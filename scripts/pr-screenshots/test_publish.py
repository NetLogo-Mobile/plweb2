import json
import os
import struct
import tempfile
import unittest
from contextlib import chdir
from pathlib import Path
from unittest.mock import patch

import publish

SHA = 'a' * 40


def directory(frames, account='小临BOT6', extra=None, sha=SHA):
    """Writes a screenshot directory: frames maps a device to its frame names."""
    manifest = {'sha': sha, 'account': account}
    root = Path(tempfile.mkdtemp())
    for device, (width, height) in publish.DEVICES.items():
        names = frames.get(device, []) if isinstance(frames, dict) else frames
        manifest[device] = names
        for name in names:
            header = b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR' + struct.pack('>II', width, height)
            (root / f'{name}-{device}.png').write_bytes(header + b'IEND\xaeB`\x82')
    (root / 'views.json').write_text(json.dumps(manifest))
    for name in extra or []:
        (root / name).write_text('x')
    return root


class PublishTests(unittest.TestCase):
    def test_only_generated_full_viewport_pngs_are_accepted(self):
        missing_device = directory(['Home'])
        manifest = json.loads((missing_device / 'views.json').read_text())
        del manifest['desktop']
        (missing_device / 'views.json').write_text(json.dumps(manifest))
        for bad in [directory(['../Home']), directory(['Home'], extra=['notes.txt']),
                    missing_device, directory(['Home'], sha='abc'),
                    directory(['Home'], extra=['Home-p2-desktop.png'])]:
            with self.assertRaises((ValueError, KeyError, FileNotFoundError)):
                publish.read_images(bad)
        manifest, images = publish.read_images(directory(
            {'mobile': ['Profile', 'Home-p2', 'Home-p3'], 'desktop': ['Profile', 'Home-p2']}))
        self.assertEqual(manifest['sha'], SHA)
        self.assertEqual(len(images), 5)

    def test_comment_lists_first_screens_and_collapses_scrolled_frames(self):
        manifest = {'sha': SHA, 'account': '小临*BOT6 <b>\nx'}
        images = {f'{name}-{device}.png': b'png'
                  for device in publish.DEVICES
                  for name in ['Profile', 'Home', 'Home-p2', 'Home-p3']}
        body = publish.comment(12, manifest, images)
        self.assertIn('/pr-screenshots/pr-12/Home-p2-mobile.png?v=' + SHA, body)
        self.assertTrue(body.startswith(publish.MARKER))
        self.assertIn(f'`{SHA[:8]}`', body)
        self.assertIn('**小临\\*BOT6 bx**', body)
        self.assertNotIn('<b>', body)
        first, scrolled = body.split('<details>')
        self.assertEqual(first.count('<img '), 4)
        self.assertIn('| `Home` |', first)
        self.assertNotIn('Home-p2', first)
        self.assertEqual(scrolled.count('<img '), 4)
        self.assertIn('滚动续屏（4 张）', scrolled)
        self.assertNotIn('| `Profile` |', scrolled)
        self.assertIn('width="260"', body)
        self.assertIn('width="520"', body)
        self.assertIn('未配置账号凭据', publish.comment(12, {'sha': SHA, 'account': ''}, images))
        self.assertIn('没有需要截图的页面改动', publish.comment(12, {'sha': SHA, 'account': ''}, {}))

    def test_publish_stores_then_creates_or_updates_its_own_comment(self):
        repo = dict(full_name='NetLogo-Mobile/plweb2', id=1097564452)
        event = {'pull_request': dict(number=7, head=dict(sha=SHA))}
        comments = [dict(id=1, user={'login': 'someone'}, body=publish.MARKER + 'x')]
        writes = []

        def api(path, body=None, method=None):
            if body is not None:
                writes.append(path)
                comments.append(dict(id=2, user={'login': 'github-actions[bot]'}, body=body['body']))
                return
            return {'pulls/7': {'head': {'sha': SHA}},
                    'issues/7/comments?per_page=100&page=1': comments}[path]

        heads = [SHA, SHA, 'b' * 40]
        with patch.object(publish, 'REPO', repo['full_name']), \
                patch.object(publish, 'api', api), \
                patch('publish.update_branch') as update, \
                patch.object(publish, 'read_images') as read:
            read.return_value = ({'sha': SHA, 'account': 'bot'}, {'Home-mobile.png': b'png'})
            publish.publish(event, '.')
            publish.publish(event, '.')
            api._ = None
            read.return_value = ({'sha': 'b' * 40, 'account': 'bot'}, {'Home-mobile.png': b'png'})
            publish.publish(event, '.')
        self.assertEqual(update.call_count, 2)
        self.assertEqual(writes, ['issues/7/comments', 'issues/comments/2'])
        self.assertIn('### 页面预览', comments[-1]['body'])

    def test_snapshot_creation_replacement_race_and_cleanup(self):
        with tempfile.TemporaryDirectory() as tmp, chdir(tmp), patch.dict(os.environ):
            publish.git('init', '-q', '--bare', 'remote')
            publish.git('init', '-q', 'runner')
            os.chdir('runner')
            publish.git('remote', 'add', 'origin', '../remote')
            publish.update_branch(lambda _: {1: {'Home-mobile.png': b'old'}})
            count = 0

            def race():
                nonlocal count
                count += 1
                if count == 1:
                    publish.update_branch(lambda _: {2: {'About-mobile.png': b'other'}})
                return True

            with patch('publish.time.sleep'):
                publish.update_branch(lambda _: {1: {'Home-p2-mobile.png': b'new'}}, race)
            self.assertEqual(
                publish.git('ls-tree', '-r', '--name-only', 'origin/pr-screenshots').splitlines(),
                ['pr-1/Home-p2-mobile.png', 'pr-2/About-mobile.png'])
            publish.update_branch(lambda _: {1: {}})
            self.assertEqual(
                publish.git('ls-tree', '-r', '--name-only', 'origin/pr-screenshots'),
                'pr-2/About-mobile.png')
            self.assertNotIn('parent ', publish.git('cat-file', '-p', 'origin/pr-screenshots'))


if __name__ == '__main__':
    unittest.main()
