"""Prefix root-relative URLs with the GitHub Pages project path (/scstech-site) in a built dist."""
import pathlib
import re
import sys

P = '/scstech-site'
ATTR = re.compile(r'((?:href|src|poster|action|data-src|data-poster|data-href)=")(/(?!/|scstech-site)[^"]*)"')
SRCSET = re.compile(r'((?:srcset|data-srcset)=")([^"]*)"')


def fix_srcset(m: re.Match) -> str:
    parts = [p.strip() for p in m.group(2).split(',')]
    parts = [P + p if p.startswith('/') and not p.startswith(P) and not p.startswith('//') else p for p in parts]
    return m.group(1) + ', '.join(parts) + '"'


def main(root: str) -> None:
    changed = 0
    for f in pathlib.Path(root).rglob('*'):
        if f.suffix not in ('.html', '.js'):
            continue
        s = f.read_text(errors='ignore')
        o = s
        if f.suffix == '.html':
            s = ATTR.sub(lambda m: m.group(1) + P + m.group(2) + '"', s)
            s = SRCSET.sub(fix_srcset, s)
        else:
            s = s.replace('`/media/video/', '`' + P + '/media/video/')
            s = re.sub(r'"/zh/"', '"' + P + '/zh/"', s)
        if s != o:
            f.write_text(s)
            changed += 1
    print('ghpages prefix: files changed', changed)


if __name__ == '__main__':
    main(sys.argv[1])
