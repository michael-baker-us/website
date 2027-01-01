"""Validate the static site and optionally stage its public files for Pages."""

import argparse
import re
import shutil
from hashlib import sha256
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
PAGES = {"index.html", "resume.html", "404.html", "concept/index.html"}
PUBLIC = PAGES | {
    "styles.css",
    "resume.css",
    "boston.js",
    "scenes.js",
    "skyline.js",
    "main.js",
    "favicon.svg",
    "favicon-night.svg",
    "Michael-Baker-Resume.pdf",
    ".nojekyll",
    "LICENSE",
    "THIRD_PARTY_NOTICES.md",
}


def require(condition, message):
    if not condition:
        raise SystemExit(message)


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.links = []
        self.feed(path.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        # 404.html supplies its own base for nested GitHub Pages URLs.
        if tag == "base":
            return
        for key, value in attrs:
            if key == "id":
                self.ids.add(value)
            if key in ("href", "src", "data-night-src", "srcset"):
                self.links.append(value)


def check_notices():
    notices = (ROOT / "THIRD_PARTY_NOTICES.md").read_text(encoding="utf-8")
    license_text = (ROOT / "LICENSE").read_text(encoding="utf-8")
    # Verify the complete MIT text shared with Postie and Lightkeeper.
    require(
        sha256(license_text.encode()).hexdigest()
        == "fefe20218ff57c30574b4d668d9dc4a545edcb47f5bd2b74dbecd8e12fccd553",
        "Review LICENSE against the upstream MIT notices",
    )
    # Compare the verbatim license block with Lucide 1.96.0, without network access.
    lucide = (
        notices.split("## Lucide and Feather")[-1]
        .partition("```text\n")[2]
        .partition("```")[0]
    )
    require(
        sha256(lucide.encode()).hexdigest()
        == "b495047bd93a9b06913511076f504daba17d5bbeb3e0650f3bb53a4220329c57",
        "Check the Lucide and Feather license text against upstream",
    )
    for path in (ROOT / "assets").glob("*/*"):
        if path.name.startswith("."):
            continue
        if path.parent.name == "pixels" and path.suffix == ".svg":
            continue  # Local pixel illustrations have a collective credit.
        require(
            f"`{path.name}`" in notices
            or f"`{path.relative_to(ROOT).as_posix()}`" in notices,
            f"Missing asset credit for {path.name}",
        )


def check_site():
    pages = {name: Page(ROOT / name) for name in PAGES}
    files = PUBLIC.copy()
    links = [(name, link) for name, page in pages.items() for link in page.links]
    for name in PUBLIC:
        if name.endswith(".css"):
            css = (ROOT / name).read_text(encoding="utf-8")
            links.extend(
                (name, url) for url in re.findall(r"""url\(['"]?([^'")]+)""", css)
            )
    for source, link in links:
        url = urlsplit(urljoin("/" + source, link))
        if url.scheme or url.netloc:
            continue
        target = url.path.lstrip("/") or "index.html"
        if re.fullmatch(r"assets/(pixels|projects)/[\w-]+\.(svg|png|webp|jpg)", target):
            files.add(target)
        require(target in files, f"{source} links outside the public site: {target}")
        if url.fragment and target in pages:
            require(
                url.fragment in pages[target].ids, f"{source} has a broken link: {link}"
            )
    for name in files:
        path = ROOT / name
        require(
            path.is_file() and path.resolve() == path, f"Missing or linked file: {name}"
        )
    return files


def check_docs():
    for folder in (
        ROOT,
        ROOT / "docs",
        ROOT / ".github",
        ROOT / ".github/ISSUE_TEMPLATE",
    ):
        for path in folder.glob("*.md"):
            body = path.read_text(encoding="utf-8")
            for link in re.findall(r'(?:\]\(|(?:src|srcset|href)=")([^")]+)', body):
                url = urlsplit(link)
                if url.scheme or url.netloc:
                    continue
                target = path.parent / url.path if url.path else path
                require(target.exists(), f"{path.name}: broken link {link}")
                if url.fragment and target.suffix == ".md":
                    headings = re.findall(
                        r"^#+ (.+)$", target.read_text(encoding="utf-8"), re.MULTILINE
                    )
                    anchors = {
                        re.sub(r"[^\w -]", "", title.lower()).replace(" ", "-")
                        for title in headings
                    }
                    require(
                        url.fragment in anchors, f"{path.name}: broken heading {link}"
                    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--stage", action="store_true", help="create a fresh _site directory"
    )
    args = parser.parse_args()
    check_notices()
    files = check_site()
    check_docs()
    print(f"Checked {len(files)} public files, links and notices.")
    if args.stage:
        output = ROOT / "_site"
        require(
            not output.exists(), "Move or remove the previous _site before staging."
        )
        output.mkdir()
        for name in sorted(files):
            target = output / name
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(ROOT / name, target)
        print("Staged _site for GitHub Pages.")


if __name__ == "__main__":
    main()
