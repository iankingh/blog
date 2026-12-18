"""Preview or remove ignored Hugo output and local caches from this checkout."""
import argparse
import os
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ('public/', '.local-public/', 'resources/_gen/', '.mypy_cache/', '.ruff_cache/')


def targets():
    # Expand only paths Git classifies as ignored. A recursive pathspec passed
    # directly to git clean can also select an entire ignored parent directory.
    ignored = subprocess.check_output(
        ['git', 'ls-files', '--others', '--ignored', '--exclude-standard', '--directory', '-z'],
        cwd=ROOT,
    )
    for item in ignored.split(b'\0'):
        name = os.fsdecode(item)
        parts = Path(name).parts
        if 'node_modules' in parts:
            continue
        if name.startswith(OUTPUT) or Path(name).name in ('.DS_Store', '__pycache__'):
            yield ':(literal)' + name


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--apply', action='store_true', help='Remove the listed output instead of previewing')
    args = parser.parse_args()
    repo = subprocess.check_output(['git', 'rev-parse', '--show-toplevel'], cwd=ROOT, text=True)
    if Path(repo.strip()).resolve() != ROOT:
        parser.error('Expected the blog checkout root')
    mode = '--force' if args.apply else '--dry-run'
    # -X keeps tracked and non-ignored files. One --force protects nested Git repos.
    paths = list(targets())
    if paths:
        subprocess.run(['git', 'clean', mode, '-dX', '--', *paths], cwd=ROOT, check=True)
    else:
        print('No local output to clean.')


if __name__ == '__main__':
    main()
