"""Check links and example coverage in the published tutorial series."""
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
POST = ROOT / 'content/post'


class TutorialSeriesTests(unittest.TestCase):
    def test_vue_index_and_navigation(self):
        lessons = sorted((POST / 'vue').glob('*.md'))
        index = lessons[0].read_text().split('## 閱讀順序')[1].split('## 如何判斷學會了')[0]
        self.assertEqual(re.findall(r'ref "/post/vue/([^"]+)"', index),
                         [p.name for p in lessons[1:]])
        for number, path in enumerate(lessons):
            with self.subTest(lesson=path.name):
                text = path.read_text()
                self.assertTrue(path.name.startswith(f'vue-{number:02}-'))
                self.assertIn(f'title: "Vue 教學 {number:02}：', text)
                nav = text.split('## 章節導覽')[1].split('## 參考資料')[0]
                links = re.findall(r'ref "/post/vue/([^"]+)"', nav)
                expected = [lessons[0].name] if number else []
                if number > 1:
                    expected.append(lessons[number - 1].name)
                if number + 1 < len(lessons):
                    expected.append(lessons[number + 1].name)
                self.assertEqual(links, expected)
                for n, target in re.findall(r'\[第 (\d+) 章[^]]*\].*?ref "/post/vue/vue-(\d+)-', text):
                    self.assertEqual(n, target)

    def test_dynamic_table_merge(self):
        rows = json.loads((ROOT / 'verification/note-review.json').read_text())
        row, = [r for r in rows if r['path'] == 'content/post/javascript/dynamic-table.md']
        originals = {item['path']: item['originalDate'] for item in row['mergedFrom']}
        self.assertEqual(originals, {
            'content/post/javascript/array-Create-Table.md': '2021-03-16T09:55:35+08:00',
            'content/post/javascript/table-Search.md': '2021-03-16T10:02:22+08:00',
        })
        self.assertEqual(row['originalDate'], min(originals.values()))
        self.assertFalse(any((ROOT / path).exists() for path in originals))
        article = (ROOT / row['path']).read_text()
        self.assertNotIn('\naliases:', article)
        self.assertEqual(article.count('\n```html\n'), 1)
        self.assertGreaterEqual(len(set(row['sources'] + row['originalReferences'])), 7)
        for url in row['sources'] + row['originalReferences']:
            self.assertIn(url, article)

    def test_angular_structure_merge(self):
        rows = json.loads((ROOT / 'verification/note-review.json').read_text())
        main = 'content/post/angular/AngularBsN02.md'
        retired = 'content/post/angular/AngularFileStructure.md'
        row, = [r for r in rows if r['path'] == main]
        self.assertEqual({item['path']: item['originalDate'] for item in row['mergedFrom']}, {
            main: '2020-07-05T19:02:31+08:00',
            retired: '2020-08-03T09:18:12+08:00',
        })
        self.assertFalse((ROOT / retired).exists())
        article = (ROOT / main).read_text()
        self.assertNotIn('\naliases:', article)
        self.assertIn('{#features}', article)
        self.assertIn('https://angular.dev/style-guide', article)
        for name in ('AngularCLInotes.md', 'AngularUseCompodoc.md'):
            self.assertIn('AngularBsN02.md" >}}#features', (POST / 'angular' / name).read_text())

    def test_merged_lessons(self):
        rows = json.loads((ROOT / 'verification/note-review.json').read_text())
        merged = [r for r in rows if r.get('mergedFrom')]
        for prefix, lang, count in [('Angular 表單實戰', 'typescript', 2),
                                    ('Vue 教學 14：', 'vue', 3),
                                    ('Vue 教學 22：', 'vue', 2)]:
            with self.subTest(title=prefix):
                row, = [r for r in merged if r['title'].startswith(prefix)]
                body = (ROOT / row['path']).read_text()
                self.assertEqual(row['originalDate'], min(x['originalDate'] for x in row['mergedFrom']))
                self.assertEqual(body.count('\n```' + lang + '\n'), count)
                self.assertNotIn('\naliases:', body)
                if lang == 'typescript':
                    self.assertIn('ref "/post/angular/AngularBsN02.md"', body)
