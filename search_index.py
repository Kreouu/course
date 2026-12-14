"""Build a portable search index from rendered Markdown sections."""

import json
from pathlib import Path

from bs4 import BeautifulSoup, Tag

HEADINGS = {"h2", "h3"}
sections = {}


def on_pre_build(config):
    sections.clear()


def on_page_content(html, page, config, files):
    course = page.meta.get("course")
    if not course:
        return

    soup = BeautifulSoup(html, "html.parser")
    for hidden in soup.select("[data-search-ignore], details, .headerlink"):
        hidden.decompose()

    page_title = page.meta.get("title") or page.title
    kind = page.meta.get("kind", "knowledge")
    records = []

    def add(title, anchor, body, parent=""):
        words = " ".join(body).strip()
        if words:
            records.append({
                "title": title,
                "page": page_title,
                "parent": parent,
                "course": course,
                "kind": "practice" if parent == "专项自测" else kind,
                "url": page.url + (f"#{anchor}" if anchor else ""),
                "text": words,
            })

    title, anchor, parent, top, body = page_title, "", "", "", []
    for node in soup.children:
        if not isinstance(node, Tag):
            continue
        if node.name in HEADINGS and node.get("id"):
            add(title, anchor, body, parent)
            title = node.get_text(" ", strip=True)
            anchor = node["id"]
            if node.name == "h2":
                top, parent = title, ""
            else:
                parent = top
            body.clear()
        elif node.name != "h1":
            body.append(node.get_text(" ", strip=True))
    add(title, anchor, body, parent)
    sections[page.url] = records


def on_post_build(config):
    root = Path(config.site_dir)
    (root / ".nojekyll").touch()
    (root / "assets").mkdir(exist_ok=True)
    data = [record for items in sections.values() for record in items]
    index = root / "assets" / "search-index.js"
    index.write_text("window.courseSearchIndex = " + json.dumps(data, ensure_ascii=False) + ";\n", encoding="utf-8")
