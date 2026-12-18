"""Keep every hashed /_astro/ file ever shipped on www.scsbelt.com.

Pages cached in browsers, WeChat or CDNs still point at older hashed file names
(the form script among them). Each deploy publishes /_astro/manifest.txt listing
every file ever shipped; the next deploy downloads that list, fetches any file
missing from the new build from the live site, and publishes the union again.

Usage: python3 scripts/carry_assets.py dist https://www.scsbelt.com
"""
import pathlib
import sys
import urllib.error
import urllib.request

UA = {"User-Agent": "scsbelt-deploy/1.0"}


def get(url: str) -> bytes | None:
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return None
        raise


def main(dist: str, site: str) -> None:
    out = pathlib.Path(dist) / "_astro"
    out.mkdir(parents=True, exist_ok=True)
    have = {p.name for p in out.iterdir() if p.is_file() and p.name != "manifest.txt"}
    live = get(f"{site}/_astro/manifest.txt")
    listed = {n.strip() for n in (live or b"").decode().splitlines() if n.strip() and "/" not in n}
    fetched = missing = 0
    for name in sorted(listed - have):
        body = get(f"{site}/_astro/{name}")
        if body is None:
            missing += 1
            print(f"warning: {name} listed but not on {site}", file=sys.stderr)
            continue
        (out / name).write_bytes(body)
        have.add(name)
        fetched += 1
    (out / "manifest.txt").write_text("\n".join(sorted(have)) + "\n")
    print(f"carry_assets: live manifest {'found' if live else 'absent (first run)'}, "
          f"{len(listed)} listed, {fetched} carried forward, {missing} gone, {len(have)} in this deploy")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2].rstrip("/"))
