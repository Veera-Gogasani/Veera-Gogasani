"""Rebuilds the Projects table in README.md from the owner's PUBLIC repositories.

- Only public, non-fork, non-archived repositories are listed. Private repositories are never
  returned by the public API call used here, so they can never appear.
- Wording comes from .github/projects.json when present, otherwise from the repo's About
  description and website.
- Repositories that are deleted or made private drop out of the table on the next run.
"""
import json, os, re, textwrap, urllib.request
from xml.sax.saxutils import escape

OWNER = os.environ.get("OWNER", "Veera-Gogasani")
SKIP = {OWNER.lower()}  # the profile repository itself
START, END = "<!-- PROJECTS:START -->", "<!-- PROJECTS:END -->"
PSTART, PEND = "<!-- POPULAR:START -->", "<!-- POPULAR:END -->"
MAX_CARDS = 6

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

# ---- Popular repositories: one SVG card per repo (light + dark), shown at the top of the README ----
LANG = {"HTML": "#e34c26", "TypeScript": "#3178c6", "JavaScript": "#f1e05a", "Python": "#3572A5",
        "CSS": "#663399", "Jupyter Notebook": "#DA5B0B", "Shell": "#89e051", "PowerShell": "#012456",
        "VBA": "#867db1", "Java": "#b07219", "C#": "#178600", "Go": "#00ADD8"}
THEME = {"light": dict(bg="#ffffff", border="#d0d7de", title="#0969da", text="#59636e", badge="#59636e"),
         "dark": dict(bg="#0d1117", border="#3d444d", title="#4493f8", text="#9198a1", badge="#9198a1")}

def card(r, t):
    c = THEME[t]
    desc = (r.get("description") or "").strip() or "No description yet."
    allw = textwrap.wrap(desc, 56)
    lines = allw[:3]
    if len(allw) > 3:
        lines[-1] = textwrap.shorten(lines[-1] + " " + allw[3], 54, placeholder=" …")
    name = escape(r["name"])
    body = "".join(f'<text x="20" y="{70 + i * 20}" class="d">{escape(l)}</text>' for i, l in enumerate(lines))
    lang = r.get("language") or ""
    foot = ""
    if lang:
        foot += f'<circle cx="26" cy="138" r="6" fill="{LANG.get(lang, "#8b949e")}"/><text x="38" y="142" class="d">{escape(lang)}</text>'
    stars = r.get("stargazers_count", 0)
    sx = 38 + len(lang) * 6.8 + 20 if lang else 20
    foot += (f'<path transform="translate({sx},130) scale(0.85)" fill="{c["text"]}" d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/>'
             f'<text x="{sx + 18}" y="142" class="d">{stars}</text>')
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="420" height="160" viewBox="0 0 420 160">
<style>.n{{font:600 15px -apple-system,'Segoe UI',Helvetica,Arial,sans-serif;fill:{c['title']}}}.d{{font:400 13px -apple-system,'Segoe UI',Helvetica,Arial,sans-serif;fill:{c['text']}}}.b{{font:500 11px -apple-system,'Segoe UI',Helvetica,Arial,sans-serif;fill:{c['badge']}}}</style>
<rect x="0.5" y="0.5" width="419" height="159" rx="8" fill="{c['bg']}" stroke="{c['border']}"/>
<path transform="translate(20,23)" fill="{c['text']}" d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/>
<text x="44" y="36" class="n">{name}</text>
<rect x="354" y="20" width="46" height="19" rx="9.5" fill="none" stroke="{c['border']}"/><text x="377" y="33.5" class="b" text-anchor="middle">Public</text>
{body}
{foot}
</svg>"""

popular = sorted(repos, key=lambda r: (-r.get("stargazers_count", 0), r["created_at"]))[:MAX_CARDS]
os.makedirs("cards", exist_ok=True)
keep = set()
for r in popular:
    for t in THEME:
        fn = f"cards/{r['name']}-{t}.svg"
        keep.add(fn)
        svg = card(r, t)
        if not os.path.exists(fn) or open(fn, encoding="utf-8").read() != svg:
            open(fn, "w", encoding="utf-8").write(svg)
for f in os.listdir("cards"):
    if f"cards/{f}" not in keep:
        os.remove(f"cards/{f}")
cells = []
for r in popular:
    n = r["name"]
    alt = escape(f'{n}: {r.get("description") or ""}', {'"': "&quot;"})
    cells.append(f'<a href="{r["html_url"]}"><img src="cards/{n}-light.svg" width="48%" alt="{alt}"></a>')
grid = "&nbsp;".join(cells)
popular_md = (f'### 📌 Popular repositories\n\n<p align="center">\n{grid}\n</p>\n\n'
              f'<p align="center"><a href="https://github.com/{OWNER}?tab=repositories">See all repositories →</a></p>')

readme = open("README.md", encoding="utf-8").read()
new = re.sub(re.escape(START) + r".*?" + re.escape(END), f"{START}\n{table}\n{END}", readme, flags=re.S)
new = re.sub(re.escape(PSTART) + r".*?" + re.escape(PEND), f"{PSTART}\n{popular_md}\n{PEND}", new, flags=re.S)
if new != readme:
    open("README.md", "w", encoding="utf-8").write(new)
    print(f"README updated: {len(repos)} public projects")
else:
    print("No change")
