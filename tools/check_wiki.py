"""Prüft die interaktiven Bausteine (interactive/*.yaml) und ihre Verwendung in docs/content/*.md.

Aufruf:  python tools/check_wiki.py [k3 k4 ...]     (ohne Argumente: alle Kapitel)
"""
import glob
import os
import re
import sys

import yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
errors = []


def err(where, msg):
    errors.append(f"{where}: {msg}")


def n_lines(code):
    return len(str(code).rstrip("\n").split("\n"))


def check_widget(where, w):
    t = w.get("type")
    if not w.get("title"):
        err(where, "title fehlt (ist die sichtbare Zeile der eingeklappten Karte)")
    if t == "quiz":
        for i, q in enumerate(w.get("questions") or [], 1):
            opts = q.get("options") or []
            cor = q.get("correct")
            if not q.get("q") or len(opts) < 2:
                err(where, f"Frage {i}: q oder options fehlen")
            for c in cor if isinstance(cor, list) else [cor]:
                if not isinstance(c, int) or not 0 <= c < len(opts):
                    err(where, f"Frage {i}: correct={cor!r} passt nicht zu {len(opts)} Optionen")
            if not q.get("explain"):
                err(where, f"Frage {i}: explain fehlt")
        if not w.get("questions"):
            err(where, "keine Fragen")
    elif t == "predict":
        for k in ("code", "answer", "explain"):
            if not w.get(k) and w.get(k) != 0:
                err(where, f"{k} fehlt")
    elif t == "parsons":
        if len(w.get("lines") or []) < 3:
            err(where, "mindestens 3 lines nötig")
        if any(not isinstance(l, str) for l in w.get("lines") or []):
            err(where, "alle lines müssen Strings sein (in Anführungszeichen setzen!)")
    elif t == "bughunt":
        total = n_lines(w.get("code", ""))
        if not w.get("bugs"):
            err(where, "bugs fehlen")
        for b in w.get("bugs") or []:
            if not isinstance(b.get("line"), int) or not 1 <= b["line"] <= total:
                err(where, f"bug line {b.get('line')!r} außerhalb 1..{total}")
            if not b.get("explain"):
                err(where, "bug ohne explain")
    elif t == "sort":
        cats = w.get("categories") or []
        if len(cats) < 2:
            err(where, "mindestens 2 categories")
        for it in w.get("items") or []:
            c = it.get("cat")
            if not (c in cats or (isinstance(c, int) and 0 <= c < len(cats))):
                err(where, f"cat {c!r} nicht in categories")
            if not isinstance(it.get("text"), str):
                err(where, f"item text muss String sein: {it.get('text')!r}")
        if not w.get("items"):
            err(where, "items fehlen")
    elif t == "cloze":
        if not re.search(r"\[\[.+?\]\]", str(w.get("code", ""))):
            err(where, "keine [[Lücke]] im code")
    elif t == "trace":
        total = n_lines(w.get("code", ""))
        if not w.get("steps"):
            err(where, "steps fehlen")
        for i, s in enumerate(w.get("steps") or [], 1):
            if not isinstance(s.get("line"), int) or not 1 <= s["line"] <= total:
                err(where, f"Schritt {i}: line {s.get('line')!r} außerhalb 1..{total}")
            for k in ("set", "heap"):
                for name, val in (s.get(k) or {}).items():
                    if not isinstance(val, str):
                        err(where, f"Schritt {i}: {k}.{name} = {val!r} muss ein String sein (in Anführungszeichen)")
            if "out" in s and not isinstance(s["out"], str):
                err(where, f"Schritt {i}: out muss String sein")
            unknown = set(s) - {"line", "set", "del", "heap", "out", "note"}
            if unknown:
                err(where, f"Schritt {i}: unbekannte Schlüssel {unknown}")
    else:
        err(where, f"unbekannter type {t!r}")


def main():
    only = set(sys.argv[1:])
    for path in sorted(glob.glob(os.path.join(ROOT, "interactive", "*.yaml"))):
        name = os.path.splitext(os.path.basename(path))[0]
        if only and name not in only:
            continue
        with open(path, encoding="utf-8") as fh:
            data = yaml.safe_load(fh) or {}
        for key, w in data.items():
            check_widget(f"interactive/{name}.yaml › {key}", w)
        md_path = os.path.join(ROOT, "docs", "content", name.replace("k", "kapitel", 1) + ".md")
        if not os.path.exists(md_path):
            err(md_path, "Kapiteldatei fehlt")
            continue
        md = open(md_path, encoding="utf-8").read()
        used = set(re.findall(r'widget\("%s",\s*"([^"]+)"\)' % name, md))
        for k in used - set(data):
            err(md_path, f'widget("{name}", "{k}") ist nicht definiert')
        for k in set(data) - used:
            err(md_path, f'Baustein "{k}" ist definiert, wird aber nicht verwendet')
        for f in re.findall(r'task\(file="([^"]+)"\)', md):
            fp = os.path.join(ROOT, f)
            if not os.path.exists(fp):
                err(md_path, f"Aufgabendatei {f} fehlt")
            else:
                t = yaml.safe_load(open(fp, encoding="utf-8"))
                for k in ("title", "difficulty", "question", "solution"):
                    if not t.get(k):
                        err(f, f"{k} fehlt")
        if 'praxis("%s")' % name not in md:
            err(md_path, "Praxis-Teil fehlt")
        pp = os.path.join(ROOT, "tasks", f"praxis_{name}.yaml")
        if not os.path.exists(pp):
            err(md_path, f"tasks/praxis_{name}.yaml fehlt")
        else:
            pr = yaml.safe_load(open(pp, encoding="utf-8"))
            for k in ("titel", "dauer", "intro", "etappen"):
                if not pr.get(k):
                    err(pp, f"{k} fehlt")
            for i, e in enumerate(pr.get("etappen") or [], 1):
                for k in ("title", "dauer", "question", "solution"):
                    if not e.get(k):
                        err(pp, f"Etappe {i}: {k} fehlt")
        body = re.sub(r"\{\{\s*(widget|task|praxis|lab|fortschritt|link|youtube_video)\(.*?\)\s*\}\}", "", md)
        for bad in ("{{", "{%", "{#"):
            if bad in body:
                err(md_path, f"enthält '{bad}' außerhalb eines Makros – Jinja würde das interpretieren")
    if errors:
        print("\n".join(errors))
        sys.exit(1)
    print("Alles in Ordnung.")


if __name__ == "__main__":
    main()
