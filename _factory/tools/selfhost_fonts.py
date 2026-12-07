#!/usr/bin/env python3
"""Serve Google Fonts from notesflix101.com itself, so pages do not wait for fonts.googleapis.com.

For each HTML file given, the Google Fonts <link rel="stylesheet"> is replaced by:
  - a small inline <style id="nf-fonts"> with the @font-face rules (no extra request before first paint),
  - <link rel="preload"> for the two fonts most pages show first, so text swaps in early (less layout jump).
The .woff2 files are saved once in /fonts/ (latin, latin-ext and devanagari only).
The Google preconnect links are removed. Running it again on the same file does nothing.

Usage:  python3 _factory/tools/selfhost_fonts.py notes/*.html arena/index.html
        python3 _factory/tools/selfhost_fonts.py --preload="Poppins:800,Barlow:400" index.html
Needs the internet only the first time a new font set is seen (cached in _factory/fonts-cache/).
"""
import hashlib, os, re, subprocess, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
FONTS = os.path.join(ROOT, "fonts")
CACHE = os.path.join(ROOT, "_factory", "fonts-cache")
KEEP = ("latin", "latin-ext", "devanagari")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"

LINK = re.compile(r'<link (?:rel="stylesheet" href="(https://fonts\.googleapis\.com/css2\?[^"]+)"|href="(https://fonts\.googleapis\.com/css2\?[^"]+)" rel="stylesheet")>\n?')
PRECONNECT = re.compile(r'<link rel="preconnect" href="https://fonts\.(?:googleapis|gstatic)\.com"(?: crossorigin)?>\n?')
FACE = re.compile(r"/\* ([a-z-]+) \*/\s*@font-face \{(.*?)\}", re.S)


def fetch(url, binary=False):
    out = subprocess.run(["curl", "-sSfL", "-A", UA, url], capture_output=True, check=True).stdout
    return out if binary else out.decode("utf-8")


def faces_for(url):
    """Return [(subset, family, style, weight, file_name, unicode_range)] for one Google css2 URL."""
    os.makedirs(CACHE, exist_ok=True)
    key = os.path.join(CACHE, hashlib.sha1(url.encode()).hexdigest()[:12] + ".css")
    if not os.path.exists(key):
        with open(key, "w") as f:
            f.write("/* " + url + " */\n" + fetch(url))
    css = open(key).read()
    faces, by_src = [], {}
    for subset, body in FACE.findall(css):
        if subset not in KEEP:
            continue
        g = lambda k: re.search(k + r":\s*([^;]+);", body).group(1).strip()
        fam = g("font-family").strip("'\"")
        style, weight = g("font-style"), g("font-weight")
        src = re.search(r"url\((https://[^)]+\.woff2)\)", body).group(1)
        name = "%s-%s%s-%s.woff2" % (re.sub(r"[^a-z0-9]+", "", fam.lower()), weight.replace(" ", "_"),
                                    "i" if style == "italic" else "", subset)
        name = by_src.setdefault(src, name)  # variable fonts: one file serves several weights
        dest = os.path.join(FONTS, name)
        if not os.path.exists(dest):
            os.makedirs(FONTS, exist_ok=True)
            with open(dest, "wb") as f:
                f.write(fetch(src, binary=True))
        faces.append((subset, fam, style, weight, name, g("unicode-range")))
    return faces


def first_paint_fonts(faces, want=None):
    """Preload the latin file of the first two families: weight 400 if present, else the lightest.
    want = [("Poppins", "800"), ...] picks exact family/weight pairs instead."""
    if want:
        return [f[4] for fw in want for f in faces if f[0] == "latin" and f[2] == "normal" and (f[1], f[3]) == fw][:3]
    picks, seen = [], []
    for _, fam, style, _, _, _ in faces:
        if fam not in seen and style == "normal":
            seen.append(fam)
    for fam in seen[:2]:
        lat = [f for f in faces if f[1] == fam and f[0] == "latin" and f[2] == "normal"]
        lat.sort(key=lambda f: (f[3] != "400", int(f[3].split()[0])))
        if lat:
            picks.append(lat[0][4])
    return picks


def convert(path, want=None):
    html = open(path, encoding="utf-8").read()
    if 'id="nf-fonts"' in html:
        return False
    m = LINK.search(html)
    if not m:
        return False
    faces = faces_for((m.group(1) or m.group(2)).replace("&amp;", "&"))
    rel = os.path.relpath(FONTS, os.path.dirname(os.path.abspath(path))).replace(os.sep, "/") + "/"
    css = "".join("@font-face{font-family:'%s';font-style:%s;font-weight:%s;font-display:swap;src:url(%s%s) format('woff2');unicode-range:%s}"
                  % (fam, style, w, rel, name, ur) for _, fam, style, w, name, ur in faces)
    pre = "".join('<link rel="preload" href="%s%s" as="font" type="font/woff2" crossorigin>' % (rel, n) for n in dict.fromkeys(first_paint_fonts(faces, want)))
    html = html[:m.start()] + pre + "\n" + '<style id="nf-fonts">' + css + "</style>\n" + html[m.end():]
    html = PRECONNECT.sub("", html)
    open(path, "w", encoding="utf-8").write(html)
    return True


if __name__ == "__main__":
    args, want = sys.argv[1:], None
    if args and args[0].startswith("--preload="):  # e.g. --preload="Poppins:800,Barlow:400"
        want = [tuple(x.rsplit(":", 1)) for x in args.pop(0)[10:].split(",")]
    n = sum(convert(p, want) for p in args)
    print("self-hosted fonts in %d of %d files" % (n, len(args)))
