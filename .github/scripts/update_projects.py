"""Rebuilds the Projects table in README.md from the owner's PUBLIC repositories.

- Only public, non-fork, non-archived repositories are listed. Private repositories are never
  returned by the public API call used here, so they can never appear.
- Wording comes from .github/projects.json when present, otherwise from the repo's About
  description and website.
- Repositories that are deleted or made private drop out of the table on the next run.
"""
import hashlib, json, os, re, textwrap, urllib.request
from xml.sax.saxutils import escape

OWNER = os.environ.get("OWNER", "Veera-Gogasani")
SKIP = {OWNER.lower()}  # the profile repository itself
START, END = "<!-- PROJECTS:START -->", "<!-- PROJECTS:END -->"

def get(url):
    req = urllib.request.Request(url, headers={"Accept": "application/vnd.github+json", "User-Agent": "profile-projects"})
    tok = os.environ.get("GITHUB_TOKEN")
    if tok:
        req.add_header("Authorization", f"Bearer {tok}")
    with urllib.request.urlopen(req) as r:
        return json.load(r)

repos, page = [], 1
while True:
    batch = get(f"https://api.github.com/users/{OWNER}/repos?type=owner&per_page=100&page={page}")
    repos += batch
    if len(batch) < 100:
        break
    page += 1

repos = [r for r in repos
         if not r.get("private") and r.get("visibility", "public") == "public"
         and not r.get("fork") and not r.get("archived") and r["name"].lower() not in SKIP]
repos.sort(key=lambda r: r["created_at"])

with open(".github/projects.json", encoding="utf-8") as f:
    over = json.load(f)

cell = lambda s: (s or "").replace("|", "\\|").replace("\n", " ").strip()
rows = ["| Project | What it does | Try it |", "|---|---|---|"]
for r in repos:
    o = over.get(r["name"], {}) if isinstance(over.get(r["name"]), dict) else {}
    title = o.get("title") or r["name"].replace("-", " ").replace("_", " ").title()
    emoji = o.get("emoji", "📦")
    text = o.get("text") or r.get("description") or "—"
    home = (r.get("homepage") or "").strip()
    trycell = f"[{o.get('try', 'Live demo')}]({home})" if home else f"[Code]({r['html_url']})"
    rows.append(f"| **[{emoji} {cell(title)}]({r['html_url']})** | {cell(text)} | {trycell} |")

# Projects that are not public GitHub repositories (e.g. a Chrome Web Store listing), kept in projects.json -> _extra
for e in over.get("_extra", []):
    rows.append(f"| **[{e.get('emoji', '🔗')} {cell(e['title'])}]({e['url']})** | {cell(e.get('text'))} | [{e.get('try', 'Open')}]({e.get('try_url', e['url'])}) |")
table = "\n".join(rows)

readme = open("README.md", encoding="utf-8").read()
new = re.sub(re.escape(START) + r".*?" + re.escape(END), f"{START}\n{table}\n{END}", readme, flags=re.S)
if new != readme:
    open("README.md", "w", encoding="utf-8").write(new)
    print(f"README updated: {len(repos)} public projects")
else:
    print("No change")
