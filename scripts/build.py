#!/usr/bin/env python3
"""Arma index.html a partir de la plantilla y sus secciones, sin dependencias."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
TEMPLATE = ROOT / "src" / "index.template.html"
SECTIONS = ROOT / "src" / "sections"
OUTPUT = ROOT / "index.html"
PATTERN = re.compile(r"<!-- INCLUDE: ([a-z][a-z0-9-]*\.html) -->")


def build():
    template = TEMPLATE.read_text(encoding="utf-8")
    names = PATTERN.findall(template)
    if not names or len(names) != len(set(names)):
        raise ValueError("La plantilla debe incluir secciones únicas")
    return PATTERN.sub(
        lambda m: (SECTIONS / m.group(1)).read_text(encoding="utf-8").rstrip(),
        template,
    )


def main():
    html = build()
    if len(sys.argv) > 1 and sys.argv[1] == "--check":
        if not OUTPUT.exists() or OUTPUT.read_text(encoding="utf-8") != html:
            print("index.html está desactualizado. Ejecutá: python scripts/build.py")
            return 1
        print("index.html coincide con las secciones.")
    else:
        OUTPUT.write_text(html, encoding="utf-8")
        print("index.html actualizado desde src/.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
