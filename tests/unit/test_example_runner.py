"""The npm entry point must isolate generated code and propagate failures."""
import json
import os
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


class ExampleRunnerTests(unittest.TestCase):
    def test_selection_and_failure_in_a_path_with_spaces(self):
        with tempfile.TemporaryDirectory(prefix='blog 測試 ') as tmp:
            root = Path(tmp).resolve()
            source = root / 'scripts/examples'
            (source / 'node_modules').mkdir(parents=True)
            for name in ('package.json', 'run-examples.mjs'):
                shutil.copyfile(ROOT / 'scripts/examples' / name, source / name)
            (source / 'check-web-examples.mjs').write_text(
                'import fs from "node:fs";\n'
                'fs.writeFileSync(process.env.BLOG_RESULTS, JSON.stringify([process.env.BLOG_NOTES_ROOT, process.cwd()]));')
            (source / 'check-angular-examples.mjs').write_text('process.exit(7);')
            env = dict(os.environ, TMPDIR=str(root), TMP=str(root), TEMP=str(root))
            for key in ('BLOG_NOTES_ROOT', 'BLOG_RESULTS'):
                env.pop(key, None)

            def run(*args):
                return subprocess.run(['node', 'run-examples.mjs', *args], cwd=source,
                                      env=env, text=True, check=False, capture_output=True, timeout=15)

            passed = run('web')
            self.assertEqual(passed.returncode, 0, passed.stderr)
            result, = root.glob('blog-examples-*/results.json')
            repo, lab = json.loads(result.read_text())
            self.assertEqual(Path(repo).resolve(), root)
            self.assertEqual(Path(lab).resolve(), result.parent)
            self.assertEqual(run('invalid').returncode, 2)
            self.assertEqual(run().returncode, 7)
