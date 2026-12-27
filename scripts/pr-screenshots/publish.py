"""Publish validated PNGs from a read-only PR run, or expire merged PRs weekly."""

import io
import json
import os
import re
import struct
import subprocess
import tempfile
import time
import zipfile
from datetime import datetime, timedelta, timezone
from pathlib import Path

BRANCH = 'pr-screenshots'
REF = f'refs/heads/{BRANCH}'
MARKER = '<!-- plweb-pr-screenshots -->'
DEVICES = {'mobile': (390, 844), 'desktop': (1440, 900)}
REPO = os.environ.get('GITHUB_REPOSITORY')


def api(path, body=None):
    args = ['gh', 'api', f'repos/{REPO}/{path}']
    if body is None:
        return json.loads(subprocess.check_output(args))
    method = 'PATCH' if '/comments/' in path else 'POST'
    subprocess.run(args + ['--method', method, '--input', '-'],
                   input=json.dumps({'body': body}).encode(), stdout=subprocess.DEVNULL, check=True)


def read_images(raw):
    # Never extract, import or execute anything supplied by the PR. Only generated names
    # and the two expected PNG sizes can reach Git or the Markdown comment.
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        if sum(item.file_size for item in archive.infolist()) > 64 * 1024**2:
            raise ValueError('Screenshot archive too large')
        manifest = json.loads(archive.read('views.json'))
        if not isinstance(manifest, dict) or set(manifest) != set(DEVICES):
            raise ValueError('Invalid screenshot manifest')
        images = {}
        for device, (viewport_width, viewport_height) in DEVICES.items():
            names = manifest[device]
            if (
                not isinstance(names, list)
                or len(names) > 256
                or len(set(names)) != len(names)
                or not all(
                    isinstance(name, str)
                    and re.fullmatch(r'[A-Za-z][A-Za-z0-9_-]{0,80}', name)
                    for name in names
                )
            ):
                raise ValueError('Invalid view names')
            for name in names:
                file = f'{name}-{device}.png'
                png = archive.read(file)
                # Every frame keeps the viewport width; extra frames show content below the fold.
                if (
                    not png.startswith(b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR')
                    or not png.endswith(b'IEND\xaeB`\x82')
                ):
                    raise ValueError(f'Invalid screenshot: {file}')
                width, height = struct.unpack('>II', png[16:24])
                if (
                    width < viewport_width
                    or width > 4096
                    or height < viewport_height
                    or height > 20000
                ):
                    raise ValueError(f'Unexpected screenshot size: {file}')
                images[file] = png
        if sorted(archive.namelist()) != sorted(['views.json', *images]):
            raise ValueError('Unexpected files in screenshot archive')
        return images


def same_pr(pr, run):
    head = pr['head']
    return (pr['state'] == 'open' and head['sha'] == run['head_sha']
            and head['ref'] == run['head_branch'] and head['repo'] is not None
            and head['repo']['id'] == run['head_repository']['id']
            and (not run['pull_requests'] or any(
                item['number'] == pr['number'] for item in run['pull_requests'])))


def expired(pr, now):
    merged = pr['merged_at']
    return bool(merged) and datetime.fromisoformat(merged) < now - timedelta(days=7)


def git(*args, data=None, env=None):
    return subprocess.check_output(['git', *args], input=data, env=env).decode().strip()


def update_branch(replacements, current=lambda: True):
    # One parentless snapshot: deleting an image must not retain it via branch history.
    # Use an isolated index and compare-and-swap, not a shared Actions concurrency group
    # (GitHub can discard pending jobs in such a group when several PRs finish together).
    with tempfile.TemporaryDirectory() as tmp:
        index = dict(os.environ, GIT_INDEX_FILE=f'{tmp}/index')
        for attempt in range(5):
            old = git('ls-remote', '--refs', 'origin', REF).split('\t')[0]
            files = {}
            if old:
                git('fetch', '-q', '--no-tags', '--depth=1', 'origin', REF)
                old = git('rev-parse', 'FETCH_HEAD')
                for line in git('ls-tree', '-r', old).splitlines():
                    match = re.fullmatch(r'100644 blob (\w+)\tpr-([1-9]\d*)/([A-Za-z][\w-]*-(?:mobile|desktop)\.png)', line)
                    if not match:
                        raise ValueError('Refusing to replace unrelated branch contents')
                    oid, number, name = match.groups()
                    files.setdefault(int(number), {})[name] = oid
            changes = replacements(set(files))
            if not changes or not current():
                return
            for number, images in changes.items():
                files[number] = {name: git('hash-object', '-w', '--stdin', data=png)
                                 for name, png in images.items()}
            git('read-tree', '--empty', env=index)
            entries = ''.join(f'100644 {oid}\tpr-{number}/{file}\n'
                              for number, group in files.items() for file, oid in group.items())
            git('update-index', '--index-info', data=entries.encode(), env=index)
            tree = git('write-tree', env=index)
            if old and tree == git('rev-parse', f'{old}^{{tree}}'):
                return
            commit = git('-c', 'user.name=github-actions[bot]', '-c',
                         'user.email=41898282+github-actions[bot]@users.noreply.github.com',
                         'commit-tree', tree, '-m', 'Refresh PR screenshots')
            pushed = subprocess.run(['git', 'push', f'--force-with-lease={REF}:{old}',
                                     'origin', f'{commit}:{REF}'])
            if pushed.returncode == 0:
                return
            if git('ls-remote', '--refs', 'origin', REF).split('\t')[0] == old:
                pushed.check_returncode()
            time.sleep(2 ** attempt)
        raise RuntimeError('Screenshot branch kept changing')


def comment(number, sha, images):
    lines = [MARKER, f'### 页面预览 · `{sha[:8]}`', '']
    if not images:
        return '\n'.join(lines + ['当前提交没有需要截图的页面改动。'])
    lines += ['使用示例数据渲染，点击图片可查看原图。合并超过 7 天后由每周任务清理。', '',
              '| 页面状态 | 移动端 · 宽 390 | PC · 宽 1440 |', '| --- | --- | --- |']
    base = f'https://raw.githubusercontent.com/{REPO}/{BRANCH}/pr-{number}'
    frames = {}
    for file in images:
        device = 'mobile' if file.endswith('-mobile.png') else 'desktop'
        frame = file[: -len(f'-{device}.png')]
        screen = re.sub(r'-p\d+$', '', frame)
        frames.setdefault(screen, {name: [] for name in DEVICES})[device].append(frame)

    def frame_number(frame):
        match = re.search(r'-p(\d+)$', frame)
        return int(match[1]) if match else 1

    for screen in sorted(frames):
        row = [f'`{screen}`']
        for device in DEVICES:
            cells = []
            for frame in sorted(frames[screen][device], key=frame_number):
                url = f'{base}/{frame}-{device}.png?v={sha}'
                cells.append(f'[![{frame} {device}]({url})]({url})')
            row.append('<br>'.join(cells) or '—')
        lines.append('| ' + ' | '.join(row) + ' |')
    return '\n'.join(lines)


def previous_comment(number):
    page = 1
    while True:
        comments = api(f'issues/{number}/comments?per_page=100&page={page}')
        for item in comments:
            if item['user']['login'] == 'github-actions[bot]' and item['body'].startswith(MARKER):
                return item['id']
        if len(comments) < 100:
            return None
        page += 1


def publish(run):
    repo = run.get('head_repository') or {}
    actor = run.get('actor') or {}
    triggered = run.get('triggering_actor') or actor
    if (run['path'] != '.github/workflows/pr-screenshots.yml' or run['event'] != 'pull_request'
            or run['conclusion'] != 'success'
            or repo.get('full_name') not in (None, REPO)
            or (repo.get('id') is not None and repo['id'] != int(os.environ.get('PROJECT_REPO_ID', 0)))
            or (actor.get('login') is not None and triggered.get('login') is not None
                and actor['login'] != triggered['login'])
            or (run.get('actor') is not None and run.get('run_attempt', 1) != 1)):
        return
    artifacts = api(f"actions/runs/{run['id']}/artifacts")['artifacts']
    artifact, = [item for item in artifacts if item['name'].startswith('pr-screenshots-')]
    # Fork runs can have an empty pull_requests array. Treat the artifact number as a hint only.
    number = int(re.fullmatch(r'pr-screenshots-([1-9]\d*)', artifact['name'])[1])

    def current():
        return same_pr(api(f'pulls/{number}'), run)

    if not current():
        print('Ignoring stale or unrelated PR run')
        return
    if artifact['size_in_bytes'] > 64 * 1024**2:
        raise ValueError('Screenshot artifact too large')
    images = read_images(subprocess.check_output(
        ['gh', 'api', f"repos/{REPO}/actions/artifacts/{artifact['id']}/zip"]))
    previous = previous_comment(number)
    if not images and not previous:
        return
    update_branch(lambda _: {number: images}, current)
    if current():
        endpoint = f'issues/comments/{previous}' if previous else f'issues/{number}/comments'
        api(endpoint, comment(number, run['head_sha'], images))


if __name__ == '__main__':
    if os.environ['GITHUB_EVENT_NAME'] == 'workflow_run':
        publish(json.loads(Path(os.environ['GITHUB_EVENT_PATH']).read_text())['workflow_run'])
    elif os.environ['GITHUB_EVENT_NAME'] == 'schedule':
        now = datetime.now(timezone.utc)
        update_branch(lambda numbers: {n: {} for n in numbers if expired(api(f'pulls/{n}'), now)})
