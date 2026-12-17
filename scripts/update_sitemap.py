#!/usr/bin/env python3
"""Regenerate the TRAILS sitemap from indexable HTML canonical URLs."""
from pathlib import Path
from html.parser import HTMLParser
from xml.etree.ElementTree import Element, SubElement, indent, tostring

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://trails-taxonomy.org/"
class Metadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonical = None
        self.noindex = False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "link" and "canonical" in a.get("rel", "").split():
            self.canonical = a.get("href")
        if tag == "meta" and a.get("name", "").lower() == "robots":
            self.noindex = "noindex" in a.get("content", "").lower()

urls = {BASE + "Taxonomy_Manuscript.pdf"}
for path in ROOT.rglob("*.html"):
    if any(part.startswith(".") for part in path.relative_to(ROOT).parts):
        continue
    parser = Metadata()
    parser.feed(path.read_text(encoding="utf-8"))
    if parser.canonical and parser.canonical.startswith(BASE) and not parser.noindex:
        urls.add(parser.canonical)
tree = Element("urlset", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
for url in sorted(urls):
    SubElement(SubElement(tree, "url"), "loc").text = url
indent(tree, space="  ")
(ROOT / "sitemap.xml").write_bytes(tostring(tree, encoding="UTF-8", xml_declaration=True) + b"\n")
print(f"Wrote {len(urls)} canonical URLs.")
