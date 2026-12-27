import io
import json
import os
import struct
import tempfile
import unittest
import zipfile
from contextlib import chdir
from datetime import datetime, timedelta, timezone
from unittest.mock import patch

import publish
from publish import git, update_branch


def archive(frames, extra=False):
    manifest = frames if isinstance(frames, dict) else {device: frames for device in publish.DEVICES}
    stream = io.BytesIO()
    with zipfile.ZipFile(stream, 'w') as output:
        output.writestr('views.json', json.dumps(manifest))
        for device, (width, height) in publish.DEVICES.items():
            for name in manifest.get(device, []):
                header = b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR' + struct.pack('>II', width, height + 500)
                output.writestr(f'{name}-{device}.png', header + b'IEND\xaeB`\x82')
        if extra:
            output.writestr('../unexpected.txt', '')
    return stream.getvalue()


class PreviewTests(unittest.TestCase):
    def test_archive_and_comment(self):
        with self.assertRaises(ValueError):
            publish.read_images(archive(['../Home']))
        with self.assertRaises(ValueError):
            publish.read_images(archive(['Home'], extra=True))
        with self.assertRaises(ValueError):
            publish.read_images(archive({'mobile': ['Home']}))
        self.assertEqual(publish.read_images(archive([])), {})
        images = publish.read_images(
            archive({'mobile': ['Profile', 'Home-comments', 'Home-comments-p2'], 'desktop': ['Profile', 'Home-comments']})
        )
        body = publish.comment(12, 'abc123', images)
        self.assertTrue(body.startswith(publish.MARKER))
        self.assertEqual(body.count('!['), 5)
        self.assertIn('`Home-comments`', body)
        self.assertIn('Home-comments-p2-mobile.png', body)
        self.assertEqual(body.count('Home-comments-p2-mobile.png'), 2)
        for file in images:
            self.assertIn(f'/pr-12/{file}?v=abc123', body)

    def test_image_must_be_full_height_viewport_width_png(self):
        def stream(mobile_width=390, mobile_height=844, suffix=b'IEND\xaeB`\x82'):
            buffer = io.BytesIO()
            with zipfile.ZipFile(buffer, 'w') as output:
                output.writestr('views.json', '{"mobile":["Home"],"desktop":["Home"]}')
                for device, (expected_width, expected_height) in publish.DEVICES.items():
                    width = mobile_width if device == 'mobile' else expected_width
                    height = mobile_height if device == 'mobile' else expected_height + 500
                    payload = b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR' + struct.pack('>II', width, height)
                    output.writestr(f'Home-{device}.png', payload + suffix)
            return buffer.getvalue()

        publish.read_images(stream())
        for width, height, suffix in [(200, 844, b'IEND\xaeB`\x82'), (390, 500, b'IEND\xaeB`\x82'),
                                      (390, 844, b'not-a-png')]:
            with self.assertRaises(ValueError):
                publish.read_images(stream(width, height, suffix))

    def test_pr_identity_and_stale_runs(self):
        head = dict(sha='abc', ref='branch', repo={'id': 1})
        pr = dict(number=12, state='open', head=head)
        run = dict(head_sha='abc', head_branch='branch', head_repository={'id': 1}, pull_requests=[])
        self.assertTrue(publish.same_pr(pr, run))
        for changed in [dict(head_sha='old'), dict(head_repository={'id': 2}),
                        dict(head_branch='other'), dict(pull_requests=[{'number': 42}])]:
            self.assertFalse(publish.same_pr(pr, run | changed))
        self.assertFalse(publish.same_pr(pr | {'state': 'closed'}, run))

    def test_publish_creates_then_updates_only_its_own_comment(self):
        repo = dict(full_name='NetLogo-Mobile/plweb2', id=1097564452)
        run = dict(path='.github/workflows/pr-screenshots.yml', event='pull_request',
                   conclusion='success', id=23, head_sha='abc', head_branch='feature',
                   head_repository=repo, pull_requests=[], run_attempt=1,
                   actor=dict(login='maintainer'), triggering_actor=dict(login='maintainer'))
        pr = dict(number=7, state='open', head=dict(sha='abc', ref='feature', repo=repo))
        artifact = dict(name='pr-screenshots-7', id=1, size_in_bytes=1024)
        comments = [dict(id=1, user={'login': 'someone'}, body=publish.MARKER)]
        writes = []

        def api(path, body=None):
            if body is not None:
                writes.append(path)
                comments.append(dict(id=2, user={'login': 'github-actions[bot]'}, body=body))
                return
            return {'actions/runs/23/artifacts': {'artifacts': [artifact]}, 'pulls/7': pr,
                    'issues/7/comments?per_page=100&page=1': comments}[path]

        with patch.dict(os.environ, REPO=repo['full_name'], PROJECT_REPO_ID=str(repo['id'])), \
                patch.object(publish, 'REPO', repo['full_name']), patch('publish.api', api), \
                patch('publish.update_branch'), \
                patch('publish.subprocess.check_output', return_value=archive(['Home'])):
            publish.publish(run)
            publish.publish(run)
            publish.publish(run | {'head_sha': 'obsolete'})
            publish.publish(run | {'run_attempt': 2})
            publish.publish(run | {'head_repository': dict(id=5, full_name='other/project')})
            publish.publish(run | {'triggering_actor': dict(login='other')})
        self.assertEqual(writes, ['issues/7/comments', 'issues/comments/2'])

    def test_weekly_retention(self):
        now = datetime.now(timezone.utc)
        self.assertFalse(publish.expired({'merged_at': None}, now))
        for days in (1, 7, 8):
            merged = (now - timedelta(days=days)).isoformat()
            self.assertEqual(publish.expired({'merged_at': merged}, now), days > 7)

    def test_snapshot_creation_replacement_race_and_cleanup(self):
        with tempfile.TemporaryDirectory() as tmp, chdir(tmp), patch.dict(os.environ):
            git('init', '-q', '--bare', 'remote')
            git('init', '-q', 'runner')
            os.chdir('runner')
            git('remote', 'add', 'origin', '../remote')
            update_branch(lambda _: {1: {'Home-mobile.png': b'old'}})
            first = git('rev-parse', 'origin/pr-screenshots')
            count = 0

            def race():
                nonlocal count
                count += 1
                if count == 1:
                    with patch.dict(os.environ):
                        update_branch(lambda _: {2: {'About-mobile.png': b'other'}})
                return True

            with patch('publish.time.sleep'):
                update_branch(lambda _: {1: {'Home-comments-p2-mobile.png': b'new'}}, race)
            self.assertEqual(count, 2)
            self.assertEqual(git('ls-tree', '-r', '--name-only', 'origin/pr-screenshots').splitlines(),
                             ['pr-1/Home-comments-p2-mobile.png', 'pr-2/About-mobile.png'])
            update_branch(lambda _: {1: {}})
            self.assertEqual(git('ls-tree', '-r', '--name-only', 'origin/pr-screenshots'), 'pr-2/About-mobile.png')
            self.assertNotEqual(git('rev-parse', 'origin/pr-screenshots'), first)
            self.assertNotIn('parent ', git('cat-file', '-p', 'origin/pr-screenshots'))
            update_branch(lambda _: {2: {}})
            self.assertEqual(git('ls-tree', 'origin/pr-screenshots'), '')


if __name__ == '__main__':
    unittest.main()
