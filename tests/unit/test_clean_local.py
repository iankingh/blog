"""Exercise the cleanup CLI only inside a disposable Git repository."""
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


class CleanupTests(unittest.TestCase):
    def test_preview_apply_and_repeat(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            script = root / 'scripts/tools/clean-local.py'
            script.parent.mkdir(parents=True)
            shutil.copyfile(ROOT / 'scripts/tools/clean-local.py', script)
            shutil.copyfile(ROOT / '.gitignore', root / '.gitignore')
            subprocess.run(['git', 'init', '-q'], cwd=root, check=True)
            remove = ['public/index.html', '.local-public/index.html', 'resources/_gen/a',
                      '.mypy_cache/a', '.ruff_cache/b', 'tests/unit/__pycache__/a.pyc',
                      '.DS_Store', 'static/.DS_Store']
            keep = ['public/tracked.txt', 'notes.md', 'node_modules/a/.DS_Store',
                    'scripts/examples/node_modules/pkg/file', 'content/post/a.md',
                    'other/public/index.html', '.hugo_build.lock', 'private.log']
            for name in remove + keep:
                path = root / name
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text('fixture')
            subprocess.run(['git', 'add', '-f', 'public/tracked.txt'], cwd=root, check=True)
            nested = root / 'public/other-checkout'
            subprocess.run(['git', 'init', '-q', str(nested)], cwd=root, check=True)
            command = [sys.executable, str(script)]
            preview = subprocess.check_output(command, cwd=root, text=True)
            self.assertIn('public/index.html', preview)
            self.assertTrue(all((root / name).exists() for name in remove + keep))
            for _ in range(2):
                subprocess.run([*command, '--apply'], cwd=root, check=True, capture_output=True)
                self.assertTrue((nested / '.git/HEAD').exists())
                for name in remove:
                    self.assertFalse((root / name).exists(), name)
                for name in keep:
                    self.assertEqual((root / name).read_text(), 'fixture')
