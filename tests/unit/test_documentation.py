"""Check local Markdown destinations in tracked repository documentation."""
import re
import subprocess
import unittest
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]


class DocumentationTests(unittest.TestCase):
    def test_relative_links(self):
        files = subprocess.check_output(
            ['git', 'ls-files', '--cached', '--others', '--exclude-standard', '-z'],
            cwd=ROOT,
        ).decode().split('\0')
        broken = []
        for name in files:
            if not name.endswith('.md') or ('/' in name and not name.startswith(('docs/', '.github/'))):
                continue
            source = ROOT / name
            if not source.is_file():
                continue
            for link in re.findall(r'\]\(([^ )\n]+)', source.read_text(encoding='utf-8')):
                url = urlsplit(link)
                if url.scheme or url.netloc or not url.path or url.path.startswith('/'):
                    continue
                target = (source.parent / unquote(url.path)).resolve()
                if not target.is_relative_to(ROOT) or not target.exists():
                    broken.append((name, link))
        self.assertEqual(broken, [])
