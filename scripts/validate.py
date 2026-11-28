#!/usr/bin/env python3
"""Validación básica de enlaces locales, anclas y metadatos; sin dependencias."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import sys

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / 'index.html'

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = set()
        self.tags = {}
        self.broken = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        self.tags[tag] = self.tags.get(tag, 0) + 1
        if 'id' in a:
            if a['id'] in self.ids:
                self.broken.append(f"Identificador repetido: #{a['id']}")
            self.ids.add(a['id'])
        for key in ('href', 'src'):
            if a.get(key):
                self.links.append((tag, key, a[key]))
        if tag == 'a' and not a.get('href'):
            self.broken.append('Enlace sin destino')
        if tag == 'img' and not a.get('alt'):
            self.broken.append('Imagen sin texto alternativo')
        if tag == 'a' and a.get('target') == '_blank' and 'noopener' not in a.get('rel', ''):
            self.broken.append('Enlace externo sin rel="noopener"')


def main():
    parser = PageParser()
    parser.feed(INDEX.read_text(encoding='utf-8'))
    for _, _, raw in parser.links:
        if raw == '#':
            parser.broken.append('Enlace provisional href="#"')
            continue
        url = urlsplit(raw)
        if url.scheme or url.netloc:
            continue
        path = unquote(url.path)
        if url.fragment and not path:
            if unquote(url.fragment) not in parser.ids:
                parser.broken.append(f'Ancla inexistente: {raw}')
        elif path and not (ROOT / path).is_file():
            parser.broken.append(f'Archivo local inexistente: {raw}')
    for required in ('main','nav','footer','h1'):
        if parser.tags.get(required, 0) != 1:
            parser.broken.append(f'Se esperaba un único <{required}>')
    if parser.broken:
        print('\n'.join('ERROR: ' + e for e in parser.broken))
        return 1
    print(f"OK: {len(parser.links)} referencias, {len(parser.ids)} identificadores y estructura semántica validada.")
    return 0

if __name__ == '__main__':
    sys.exit(main())
