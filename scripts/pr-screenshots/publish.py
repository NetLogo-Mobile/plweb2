"""Store screenshots of the PR head in the screenshot branch and keep one bot comment current.

Runs on the pull_request event with the default token only; it never executes PR code.
"""

import json
import os
import re
import struct
import subprocess
import tempfile
import time
import urllib.request
from pathlib import Path

MARKER = '<!-- plweb-pr-screenshots -->'
DEVICES = {'mobile': (390, 844), 'desktop': (1440, 900)}
# Scaled previews keep the table scannable; each image links to the full-size screenshot.
WIDTH = {'mobile': 260, 'desktop': 520}
NAME = re.compile(r'[A-Za-z][A-Za-z0-9_-]{0,80}')
SCROLLED = re.compile(r'-p(\d+)$')
MAX_IMAGES_BYTES = 64 * 1024**2
MAX_COMMENT_CHARS = 65000
TOKEN = os.environ.get('GITHUB_TOKEN', '')
REPO = os.environ.get('GITHUB_REPOSITORY', '')
API = os.environ.get('GITHUB_API_URL', 'https://api.github.com')


def request(url, data=None, headers=None, method=None):
    req = urllib.request.Request(url, data=data, method=method or ('POST' if data is not None else 'GET'))
    for key, value in (headers or {}).items():
        req.add_header(key, value)
    with urllib.request.urlopen(req, timeout=120) as response:
        raw = response.read()
    return json.loads(raw) if raw else None


def api(path, body=None, method=None):
    headers = {
        'Authorization': f'Bearer {TOKEN}',
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
    }
    data = None
    if body is not None:
        data = json.dumps(body).encode()
        headers['Content-Type'] = 'application/json'
    return request(f'{API}/repos/{REPO}/{path}'.rstrip('/'), data, headers, method)


BRANCH = 'pr-screenshots'
REF = f'refs/heads/{BRANCH}'
BASE = f'https://raw.githubusercontent.com/{REPO}/{BRANCH}'


def git(*args, data=None, env=None):
    return subprocess.check_output(['git', *args], input=data, env=env).decode().strip()


def update_branch(replacements, current=lambda: True):
    """Rewrites `pr-<number>/` in the screenshot branch as one parentless snapshot.

    The branch is a single commit so removed images do not linger in history, and the
    push is compare-and-swap so two PRs finishing together never overwrite each other.
    """
    with tempfile.TemporaryDirectory() as tmp:
        index = dict(os.environ, GIT_INDEX_FILE=f'{tmp}/index')
        for attempt in range(5):
            old = git('ls-remote', '--refs', 'origin', REF).split('\t')[0]
            files = {}
            if old:
                git('fetch', '-q', '--no-tags', '--depth=1', 'origin', REF)
                old = git('rev-parse', 'FETCH_HEAD')
                for line in git('ls-tree', '-r', old).splitlines():
                    match = re.fullmatch(
                        r'100644 blob (\w+)\tpr-([1-9]\d*)/([A-Za-z][\w-]*-(?:mobile|desktop)\.png)', line)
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


def read_images(directory):
    # Only generated names and the two expected PNG sizes reach the comment.
    directory = Path(directory)
    files = {entry.name for entry in directory.iterdir() if entry.is_file()}
    manifest = json.loads((directory / 'views.json').read_text())
    if (
        not isinstance(manifest, dict)
        or set(manifest) != {'sha', 'account', 'mobile', 'desktop'}
        or not re.fullmatch(r'[0-9a-f]{40}', manifest['sha'] or '')
        or not isinstance(manifest['account'], str)
        or len(manifest['account']) > 80
    ):
        raise ValueError('Invalid screenshot manifest')
    images = {}
    for device, (viewport_width, viewport_height) in DEVICES.items():
        names = manifest[device]
        if (
            not isinstance(names, list)
            or len(names) > 256
            or len(set(names)) != len(names)
            or not all(isinstance(name, str) and NAME.fullmatch(name) for name in names)
        ):
            raise ValueError('Invalid view names')
        for name in names:
            file = f'{name}-{device}.png'
            png = (directory / file).read_bytes()
            # Every frame keeps the viewport width; extra frames show content below the fold.
            if (
                not png.startswith(b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR')
                or not png.endswith(b'IEND\xaeB`\x82')
            ):
                raise ValueError(f'Invalid screenshot: {file}')
            width, height = struct.unpack('>II', png[16:24])
            if width != viewport_width or not viewport_height <= height <= viewport_height * 4:
                raise ValueError(f'Unexpected screenshot size: {file}')
            images[file] = png
    if files != {'views.json', *images}:
        raise ValueError('Unexpected files in screenshot directory')
    if sum(len(png) for png in images.values()) > MAX_IMAGES_BYTES:
        raise ValueError('Screenshots too large')
    return manifest, images


def escape(text):
    """Renders an API-supplied nickname as plain text: no HTML, no line breaks, no emphasis."""
    return re.sub(r'([*_`])', r'\\\1', re.sub(r'[<>\x00-\x1f\x7f]', '', text))


def comment(number, manifest, images):
    sha = manifest['sha']
    account = escape(manifest['account'])
    urls = {file: f'{BASE}/pr-{number}/{file}?v={sha}' for file in images}
    lines = [
        MARKER,
        f'### 页面预览 · `{sha[:8]}`',
        '',
        (f'以账号 **{account}** 登录线上社区后的实际页面，数据来自真实 API；'
         if account else '未配置账号凭据，按游客视角访问线上真实 API；'),
        '点击图片查看原图。',
        '',
    ]
    # `<screen>` maps to its frames: the first screen and any scrolled frames.
    screens = {}
    for file in images:
        device = 'mobile' if file.endswith('-mobile.png') else 'desktop'
        frame = file[: -len(f'-{device}.png')]
        screens.setdefault(SCROLLED.sub('', frame), []).append((frame, device))
    if not screens:
        return '\n'.join(lines + ['当前提交没有需要截图的页面改动。'])

    def cell(screen, device, scrolled):
        picked = sorted(
            (frame for frame, dev in screens[screen]
             if dev == device and bool(SCROLLED.search(frame)) == scrolled),
            key=lambda frame: int((SCROLLED.search(frame) or [0, 1])[1]),
        )
        return ''.join(
            f'<a href="{urls[f"{frame}-{device}.png"]}">'
            f'<img src="{urls[f"{frame}-{device}.png"]}" width="{WIDTH[device]}" '
            f'alt="{frame} {device}"></a>'
            for frame in picked
        ) or '—'

    def table(names, scrolled):
        return [
            '| 页面状态 | 移动端 · 宽 390 | PC · 宽 1440 |',
            '| --- | --- | --- |',
            *(
                f'| `{screen}` | {cell(screen, "mobile", scrolled)} | {cell(screen, "desktop", scrolled)} |'
                for screen in names
            ),
        ]

    ordered = sorted(screens)
    lines += table(ordered, scrolled=False)
    scrolled_screens = [screen for screen in ordered if any(SCROLLED.search(f) for f, _ in screens[screen])]
    if scrolled_screens:
        count = sum(sum(bool(SCROLLED.search(f)) for f, _ in screens[s]) for s in scrolled_screens)
        lines += ['', '<details>', f'<summary>滚动续屏（{count} 张）</summary>', '',
                  *table(scrolled_screens, scrolled=True), '', '</details>']
    body = '\n'.join(lines)
    if len(body) > MAX_COMMENT_CHARS:
        raise ValueError('Comment too long')
    return body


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


def publish(event, directory):
    number = event['pull_request']['number']
    manifest, images = read_images(directory)

    def current():
        return api(f'pulls/{number}')['head']['sha'] == manifest['sha']

    if not current():
        print(f'Skipping screenshots of {manifest["sha"][:8]}; the PR head moved on')
        return
    previous = previous_comment(number)
    if not images and not previous:
        return
    update_branch(lambda numbers: {number: images}, current)
    if current():
        body = comment(number, manifest, images)
        if previous:
            api(f'issues/comments/{previous}', {'body': body}, 'PATCH')
        else:
            api(f'issues/{number}/comments', {'body': body})
        print(f'Published {len(images)} screenshots for {manifest["sha"][:8]}')


if __name__ == '__main__':
    publish(json.loads(Path(os.environ['GITHUB_EVENT_PATH']).read_text()),
            os.environ.get('SCREENSHOT_DIR', 'pr-images'))
