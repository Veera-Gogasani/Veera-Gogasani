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

# ---- Popular repositories: one modern SVG card per public repo, shown at the top of the README ----
LANG = {"HTML": "#e34c26", "TypeScript": "#3178c6", "JavaScript": "#f1e05a", "Python": "#3572A5",
        "CSS": "#663399", "Jupyter Notebook": "#DA5B0B", "Shell": "#89e051", "PowerShell": "#5391FE",
        "VBA": "#867db1", "Java": "#b07219", "C#": "#178600", "Go": "#00ADD8"}
ACCENT = "#3b82f6"   # one calm accent for every card
FONT = "-apple-system,'Segoe UI',Inter,Helvetica,Arial,sans-serif"

def initials(title):
    words = [w for w in re.split(r"[\s\-_]+", title) if w and w[0].isalnum()]
    return "".join(w[0] for w in words[:2]).upper() or title[:2].upper()

def card(r, o, k):
    title = o.get("title") or r["name"].replace("-", " ").replace("_", " ").title()
    desc = (r.get("description") or "").strip() or "No description yet."
    allw = textwrap.wrap(desc, 50)
    lines = allw[:3]
    if len(allw) > 3:
        lines[-1] = textwrap.shorten(lines[-1] + " " + allw[3], 48, placeholder=" …")
    body = "".join(f'<text x="28" y="{108 + i * 21}" class="d">{escape(l)}</text>' for i, l in enumerate(lines))
    lang = r.get("language") or ""
    foot = ""
    x = 28
    if lang:
        foot += (f'<circle cx="{x + 5}" cy="186" r="5" fill="{LANG.get(lang, "#8b949e")}"/>'
                 f'<text x="{x + 16}" y="190.5" class="f">{escape(lang)}</text>')
        x += 16 + len(lang) * 8 + 22
    foot += f'<text x="{x}" y="190.5" class="f">★ {r.get("stargazers_count", 0)}</text>'
    if (r.get("homepage") or "").strip():
        foot += (f'<rect x="330" y="170" width="92" height="30" rx="6" fill="none" stroke="{ACCENT}" stroke-opacity="0.9"/>'
                 f'<text x="376" y="190" class="l" text-anchor="middle">Live demo</text>')
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="450" height="220" viewBox="0 0 450 220">
<style>.t{{font:600 19px {FONT};fill:#f1f5f9}}.s{{font:400 12.5px {FONT};fill:#94a3b8}}.d{{font:400 14.5px {FONT};fill:#cbd5e1}}.f{{font:500 13px {FONT};fill:#94a3b8}}.l{{font:600 13px {FONT};fill:#93c5fd}}.i{{font:700 16px {FONT};fill:#93c5fd}}</style>
<defs><clipPath id="c"><rect width="450" height="220" rx="12"/></clipPath></defs>
<g clip-path="url(#c)"><rect width="450" height="220" fill="#0f172a"/><rect width="4" height="220" fill="{ACCENT}"/></g>
<rect x="0.5" y="0.5" width="449" height="219" rx="12" fill="none" stroke="#334155"/>
<rect x="28" y="26" width="44" height="44" rx="10" fill="#1e293b" stroke="#334155"/>
<text x="50" y="54" class="i" text-anchor="middle">{escape(initials(title))}</text>
<text x="86" y="44" class="t">{escape(title)}</text>
<text x="86" y="64" class="s">{escape(OWNER)}/{escape(r["name"])}</text>
<line x1="28" y1="84" x2="422" y2="84" stroke="#1e293b"/>
{body}
{foot}
</svg>"""

popular = sorted(repos, key=lambda r: (-r.get("stargazers_count", 0), r["created_at"]))[:MAX_CARDS]
os.makedirs("cards", exist_ok=True)
keep = set()
for k, r in enumerate(popular):
    o = over.get(r["name"], {}) if isinstance(over.get(r["name"]), dict) else {}
    fn = f"cards/{r['name']}.svg"
    keep.add(fn)
    svg = card(r, o, k)
    if not os.path.exists(fn) or open(fn, encoding="utf-8").read() != svg:
        open(fn, "w", encoding="utf-8").write(svg)
for f in os.listdir("cards"):
    if f"cards/{f}" not in keep:
        os.remove(f"cards/{f}")
cells = []
for r in popular:
    n = r["name"]
    alt = escape(f'{n}: {r.get("description") or ""}', {'"': "&quot;"})
    ver = hashlib.sha1(open(f"cards/{n}.svg", "rb").read()).hexdigest()[:8]  # changes the URL when the card changes, so GitHub's image cache refreshes
    cells.append(f'<a href="{r["html_url"]}"><img src="cards/{n}.svg?v={ver}" width="48%" alt="{alt}"></a>')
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
