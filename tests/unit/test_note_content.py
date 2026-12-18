"""Ensure new notes cannot bypass manifest coverage or exact pagination checks."""
import importlib.util
import tempfile
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location(
    'note_content', Path(__file__).resolve().parents[2] / 'scripts/checks/check-note-content.py')
notes = importlib.util.module_from_spec(spec)
spec.loader.exec_module(notes)


class NoteContentTests(unittest.TestCase):
    def test_tag_spelling_across_articles(self):
        entries = [{'url': '/one/', 'tags': ['GitHub', 'Spring Boot']},
                   {'url': '/two/', 'tags': ['GitHub', 'Spring']}]
        notes.check_tag_spelling(entries)
        for variant in ('github', 'GITHUB', 'Spring boot'):
            with self.subTest(tag=variant), self.assertRaisesRegex(ValueError, 'tag spelling.*two'):
                notes.check_tag_spelling([entries[0], {'url': '/two/', 'tags': [variant]}])

    def test_reject_finder_metadata_in_output(self):
        for filename in ('.DS_Store', 'images/.DS_Store', 'images/._photo.png'):
            with self.subTest(filename=filename), tempfile.TemporaryDirectory() as directory:
                path = Path(directory) / filename
                path.parent.mkdir(exist_ok=True)
                path.touch()
                with self.assertRaisesRegex(ValueError, 'Finder metadata'):
                    notes.check_site(Path(directory), 1)

    def test_first_publication_and_recorded_revision(self):
        front = 'date: 2024-02-01\n# lastmod: optional\n'
        row = {'path': 'note.md'}
        notes.check_revision_date(front, row)
        notes.check_revision_date(front, dict(row, lastmod=None))
        for revision in ('2024-03-02', '"2024-03-02T21:35:00+08:00"'):
            with self.subTest(revision=revision):
                notes.check_revision_date(front + 'lastmod: ' + revision, dict(row, lastmod='2024-03-02'))

    def test_revision_requires_matching_article_and_manifest(self):
        row = {'path': 'note.md', 'lastmod': '2024-03-02'}
        for front, record in [
            ('', row),
            ('lastmod: 2024-03-01', row),
            ('lastmod: 2024-03-02', {'path': 'note.md'}),
            ('lastmod:  \ndraft: false', {'path': 'note.md'}),
            ('lastmod: 2024-03-02', dict(row, presentationUpdatedAt='2024-03-02T12:45:00+08:00')),
        ]:
            with self.subTest(front=front, record=record), self.assertRaisesRegex(ValueError, 'lastmod'):
                notes.check_revision_date(front, record)

    def test_manifest_requires_exact_unique_coverage(self):
        actual = {'a.md', 'b.md'}
        notes.validate_manifest_paths([{'path': p} for p in sorted(actual)], actual)
        for paths in [[], ['a.md'], ['a.md', 'a.md', 'b.md'], ['a.md', 'c.md']]:
            with self.subTest(paths=paths), self.assertRaises(ValueError):
                notes.validate_manifest_paths([{'path': p} for p in paths], actual)

    def test_exact_and_partial_page_boundaries(self):
        for count, sizes in [(1, [1]), (10, [10]), (11, [10, 1]),
                             (130, [10] * 13), (132, [10] * 13 + [2])]:
            with self.subTest(count=count):
                self.assertEqual(notes.pagination_sizes(count), sizes)

    def test_empty_population_is_not_a_pass(self):
        with self.assertRaises(ValueError):
            notes.pagination_sizes(0)

    def fixture(self, root, count):
        pages = {}
        for section in ('', 'post/'):
            for number, size in enumerate(notes.pagination_sizes(count), 1):
                p = root / section / ('index.html' if number == 1 else f'page/{number}/index.html')
                p.parent.mkdir(parents=True, exist_ok=True)
                jump = '' if section else '<a href="#quests">閱讀筆記</a>'
                p.write_text(jump + '<article class="quest-card"></article>' * size)
                pages[p.resolve()] = notes.Page(p.read_text())
        return pages

    def test_home_page_two_must_link_to_its_own_journal(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            pages = self.fixture(root, 11)
            p = root / 'page/2/index.html'
            pages[p.resolve()] = notes.Page(p.read_text().replace('href="#quests"', 'href="/blog/#quests"'))
            with self.assertRaisesRegex(ValueError, 'home page 2: missing same-page link'):
                notes.check_pagination(root, pages, 11)

    def test_partial_last_page_requires_exact_card_count(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            pages = self.fixture(root, 132)
            notes.check_pagination(root, pages, 132)
            p = root / 'post/page/14/index.html'
            pages[p.resolve()] = notes.Page('<article class="quest-card"></article>' * 10)
            with self.assertRaisesRegex(ValueError, 'expected 2 quest cards'):
                notes.check_pagination(root, pages, 132)

    def test_missing_or_stale_pages_fail(self):
        for mode in ('missing', 'stale'):
            with self.subTest(mode=mode), tempfile.TemporaryDirectory() as directory:
                root = Path(directory)
                pages = self.fixture(root, 132)
                if mode == 'missing':
                    (root / 'page/14/index.html').unlink()
                else:
                    p = root / 'post/page/15/index.html'
                    p.parent.mkdir(parents=True)
                    p.write_text('stale')
                with self.assertRaises(ValueError):
                    notes.check_pagination(root, pages, 132)

    def test_xml_search_requires_all_json_note_urls(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / 'search-index.json').write_text('[{"url":"/blog/post/note/"}]')
            (root / 'searchindexes.xml').write_text(
                '<search><entry><url>/post/note/</url></entry></search>')
            with self.assertRaisesRegex(ValueError, 'XML search index'):
                notes.check_site(root, 1)

    def test_generated_links_respect_project_base_path(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.fixture(root, 1)
            (root / 'search-index.json').write_text('[{"url":"/blog/post/note/"}]')
            (root / 'searchindexes.xml').write_text('<search><entry><url>/blog/post/note/</url></entry></search>')
            (root / 'images').mkdir()
            (root / 'images/note.png').touch()
            note = root / 'post/note/index.html'
            note.parent.mkdir()
            home = root / 'index.html'
            home.write_text(home.read_text() + '<div id="quests"></div><a href="/blog/post/note/">筆記</a>')
            valid = ('<a href="https://iankingh.github.io/">作者首頁</a>'
                     '<a href="https://iankingh.github.io/another-project/">其他專案</a>'
                     '<a href="https://example.org/post/note/">來源</a>'
                     '<img alt="範例" src="../../images/note.png">')
            note.write_text(valid)
            notes.check_site(root, 1)
            for link in ('<a href="/post/missing/">筆記</a>', '<img alt="" src="/images/note.png">',
                         '<a href="https://iankingh.github.io/post/note/">筆記</a>',
                         '<a href="../../../post/note/">筆記</a>'):
                with self.subTest(link=link):
                    note.write_text(valid + link)
                    with self.assertRaisesRegex(ValueError, 'missing /blog/ prefix'):
                        notes.check_site(root, 1)

    def test_search_requires_exact_count_and_unique_urls(self):
        import json
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            for entries in [[{'url': '/a/'}], [{'url': '/a/'}, {'url': '/a/'}]]:
                with self.subTest(entries=entries):
                    (root / 'search-index.json').write_text(json.dumps(entries))
                    with self.assertRaisesRegex(ValueError, '2 unique published notes'):
                        notes.check_site(root, 2)


if __name__ == '__main__':
    unittest.main()
