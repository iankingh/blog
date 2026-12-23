"""Check the complete note review manifest and optional Hugo output (stdlib only).

Usage: python3 scripts/checks/check-note-content.py [--site /tmp/blog-output]
The manifest preserves publication dates and records the actual validation scope.
This checks structure and links, not the accuracy of every technical statement.
"""
import argparse
import json
import re
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[2]

def fail(message):
    raise ValueError(message)

def fences(body, label):
    opened = None
    code = []
    prose = []
    for line in body.splitlines():
        if opened:
            if re.fullmatch(r'\s*' + re.escape(opened) + r'\s*', line):
                if not ''.join(code).strip():
                    fail(f'{label}: empty code block')
                opened = None
                code = []
            else:
                code.append(line)
        else:
            match = re.match(r'^(`{3,}|~{3,})(.*)$', line)
            if match:
                if not match[2].strip():
                    fail(f'{label}: missing code language')
                opened = match[1]
            else:
                prose.append(line)
    if opened:
        fail(f'{label}: unclosed code block')
    return '\n'.join(prose)

class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.ids, self.links, self.cards = set(), [], []
        self.feed(text)
    def handle_starttag(self, tag, attributes):
        a = dict(attributes)
        if a.get('id'):
            self.ids.add(a['id'])
        if tag in ('a', 'link') and a.get('href'):
            self.links.append(a['href'])
        if tag in ('img', 'script', 'source') and a.get('src'):
            self.links.append(a['src'])
        if tag == 'article' and 'quest-card' in a.get('class', '').split():
            self.cards.append(a)
        if tag == 'img' and 'alt' not in a:
            fail('Image missing alt attribute')

def validate_manifest_paths(rows, actual):
    paths = [row['path'] for row in rows]
    if not paths or len(paths) != len(set(paths)) or set(paths) != actual:
        fail('Manifest must cover every note exactly once')

def check_revision_date(front, row):
    field = re.search(r'^lastmod:[ \t]*(.*)$', front, re.MULTILINE)
    lastmod = field[1].strip().strip('"\'') if field else None
    if field and not lastmod:
        fail(f'{row["path"]}: empty lastmod')
    revision_day = lastmod.split('T')[0] if lastmod else None
    if revision_day != row.get('lastmod'):
        fail(f'{row["path"]}: lastmod date differs from the manifest')
    if row.get('presentationUpdatedAt') and lastmod != row['presentationUpdatedAt']:
        fail(f'{row["path"]}: presentation revision time differs from lastmod')

def pagination_sizes(note_count, page_size=10):
    if note_count <= 0 or page_size <= 0:
        fail('Note count and page size must be positive')
    return [min(page_size, note_count - start)
            for start in range(0, note_count, page_size)]

def check_pagination(site, pages, note_count):
    sizes = pagination_sizes(note_count)
    for section in ('', 'post/'):
        for number, expected in enumerate(sizes, 1):
            p = site / section / ('index.html' if number == 1 else f'page/{number}/index.html')
            if not p.exists() or len(pages[p.resolve()].cards) != expected:
                fail(f'{section or "home"} page {number}: expected {expected} quest cards')
            if not section and '#quests' not in pages[p.resolve()].links:
                fail(f'home page {number}: missing same-page link to #quests')
        for p in (site / section / 'page').glob('*/index.html'):
            if p.parent.name.isdigit() and int(p.parent.name) > len(sizes):
                fail(f'{section or "home"}: unexpected page {p.parent.name}')

def check_tag_spelling(entries):
    """Use Hugo's parsed tags so both inline and block YAML lists are covered."""
    spellings = {}
    for entry in entries:
        for tag in entry.get('tags', []):
            original = spellings.setdefault(tag.casefold(), tag)
            if tag != original:
                fail(f'Inconsistent tag spelling: {original!r} and {tag!r} at {entry["url"]}')


def check_site(site, note_count):
    for path in site.rglob('*'):
        if path.name == '.DS_Store' or path.name.startswith('._'):
            fail(f'Unexpected Finder metadata in site: {path.relative_to(site)}')
    if (site / 'note-review').exists():
        fail('Retired note-review page must not be generated (use a clean output directory)')
    index = json.loads((site / 'search-index.json').read_text())
    entries = index if isinstance(index, list) else index['posts']
    check_tag_spelling(entries)
    if len(entries) != note_count or len({x['url'] for x in entries}) != note_count:
        fail(f'Search index must contain {note_count} unique published notes')
    xml_index = ET.parse(site / 'searchindexes.xml').getroot()
    xml_urls = [entry.findtext('url') for entry in xml_index.findall('entry')]
    if (xml_index.tag != 'search' or len(xml_urls) != len(set(xml_urls))
            or not {note['url'] for note in entries}.issubset(xml_urls)):
        fail('XML search index must contain every published note at its original URL')
    pages = {p.resolve(): Page(p.read_text()) for p in site.rglob('*.html')}
    site_entries = {entry.name for entry in site.iterdir()}
    broken = []
    for filename, page in pages.items():
        base = 'https://iankingh.github.io/blog/' + str(filename.relative_to(site.resolve())).replace('index.html', '')
        for raw in page.links:
            if raw.startswith(('mailto:', 'tel:', 'data:', 'javascript:')):
                continue
            url = urlsplit(urljoin(base, raw))
            if url.hostname != 'iankingh.github.io':
                continue
            if not url.path.startswith('/blog/'):
                # Absolute links can intentionally point to the profile or another Pages project.
                first_segment = unquote(url.path).strip('/').partition('/')[0]
                if not urlsplit(raw).netloc or first_segment in site_entries:
                    broken.append((str(filename.relative_to(site.resolve())), raw, 'missing /blog/ prefix'))
                continue
            relative = unquote(url.path[len('/blog/'):])
            target = (site / relative).resolve()
            if target.is_dir() or (not target.exists() and not target.suffix):
                target = target / 'index.html'
            missing_anchor = (url.fragment and target.suffix == '.html' and target in pages
                              and unquote(url.fragment) not in pages[target].ids)
            if not target.exists() or missing_anchor:
                broken.append((str(filename.relative_to(site.resolve())), raw))
    if broken:
        fail('Broken internal links/assets/anchors:\n' + '\n'.join(map(str, sorted(set(broken))[:50])))
    check_pagination(site, pages, note_count)
    sizes = pagination_sizes(note_count)
    print(f'PASS search {note_count} notes; home/post {len(sizes)} pages, '
          f'10 per page (last {sizes[-1]}); links, anchors, images/assets in {len(pages)} HTML pages')

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--site', type=Path)
    args = parser.parse_args()
    rows = json.loads((ROOT / 'verification/note-review.json').read_text())
    actual = {str(p.relative_to(ROOT)) for p in (ROOT / 'content/post').rglob('*.md')}
    validate_manifest_paths(rows, actual)
    for row in rows:
        p = ROOT / row['path']
        text = p.read_text()
        match = re.match(r'\A---\n(.*?)\n---\n(.*)\Z', text, re.DOTALL)
        if not match:
            fail(f'{p}: invalid front matter boundary')
        front, body = match.groups()
        for key in ('title', 'description', 'date', 'categories', 'tags'):
            value = re.search(r'^' + key + r':[^\n]*', front, re.MULTILINE)
            if not value or (key in ('title', 'description') and re.search(r':\s*[\"\']{2}\s*$', value[0])):
                fail(f'{p}: missing {key}')
        date = re.search(r'^date:\s*(.*)$', front, re.MULTILINE)[1].strip('"\'')
        if date != row['originalDate']:
            fail(f'{p}: original publication date changed')
        if row['title'] not in front:
            fail(f'{p}: manifest title does not match the article')
        for source in row.get('originalReferences', []):
            if source not in body:
                fail(f'{p}: original reference removed: {source}')
        prose = fences(body, row['path'])
        if re.search(r'^## 查核範圍\s*$|^### 原始筆記(?:保留的來源|的其他連結)\s*$', prose, re.MULTILINE):
            fail(f'{p}: validation/source bookkeeping belongs in docs, not article sections')
        if '/note-review' in prose:
            fail(f'{p}: retired note-review page is still linked')
        if len(re.findall(r'^## 參考資料\s*$', prose, re.MULTILINE)) != 1:
            fail(f'{p}: expected one reference section')
        bibliography = prose.split('## 參考資料', 1)[1]
        urls = re.findall(r'^- .*?\]\((https?://[^\s]+)\)', bibliography, re.MULTILINE)
        if len(urls) != len(set(urls)):
            fail(f'{p}: duplicate URLs in reference list')
        check_revision_date(front, row)
        if re.search(r'^(?:<<<<<<<|=======|>>>>>>>|#+\s*(?:TODO|TBD|待補|未完成)\s*$)', prose, re.MULTILINE):
            fail(f'{p}: conflict/template marker')
        if '適用' not in prose or not row['context'] or not row['sources'] or not row['verification']:
            fail(f'{p}: missing context/source/validation scope')
        for reference in re.findall(r'{{< ref "([^"]+)" >}}', prose):
            if not (ROOT / 'content' / reference.lstrip('/')).exists():
                fail(f'{p}: unresolved ref {reference}')
        if not row['published'] or row['status'] != 'complete' or not re.search(r'^draft:\s*false\s*$', front, re.MULTILINE):
            fail(f'{p}: review or publication incomplete')
    print(f'PASS {len(rows)} manifest entries: dates retained, summaries/context/sources, code fences and refs')
    if args.site:
        check_site(args.site.resolve(), len(rows))

if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, KeyError, ET.ParseError) as error:
        raise SystemExit(f'FAIL {error}')
