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

# ---- Popular repositories: one modern SVG card per public repo, shown at the top of the README ----
LANG = {"HTML": "#e34c26", "TypeScript": "#3178c6", "JavaScript": "#f1e05a", "Python": "#3572A5",
        "CSS": "#663399", "Jupyter Notebook": "#DA5B0B", "Shell": "#89e051", "PowerShell": "#5391FE",
        "VBA": "#867db1", "Java": "#b07219", "C#": "#178600", "Go": "#00ADD8"}
# accent gradients, picked in order so neighbouring cards differ
ACCENTS = [("#6366f1", "#06b6d4"), ("#ec4899", "#f59e0b"), ("#10b981", "#3b82f6"),
           ("#f97316", "#ef4444"), ("#8b5cf6", "#ec4899"), ("#14b8a6", "#84cc16")]
FONT = "-apple-system,'Segoe UI',Inter,Helvetica,Arial,sans-serif"

def card(r, o, k):
    a1, a2 = ACCENTS[k % len(ACCENTS)]
    title = o.get("title") or r["name"].replace("-", " ").replace("_", " ").title()
    emoji = o.get("emoji", "📦")
    desc = (r.get("description") or "").strip() or "No description yet."
    allw = textwrap.wrap(desc, 54)
    lines = allw[:3]
    if len(allw) > 3:
        lines[-1] = textwrap.shorten(lines[-1] + " " + allw[3], 52, placeholder=" …")
    body = "".join(f'<text x="24" y="{98 + i * 19}" class="d">{escape(l)}</text>' for i, l in enumerate(lines))
    lang = r.get("language") or ""
    x = 24
    foot = ""
    if lang:
        w = 30 + len(lang) * 7.6
        foot += (f'<rect x="{x}" y="166" width="{w}" height="22" rx="11" fill="#ffffff" fill-opacity="0.08" stroke="#ffffff" stroke-opacity="0.12"/>'
                 f'<circle cx="{x + 12}" cy="177" r="4.5" fill="{LANG.get(lang, "#8b949e")}"/>'
                 f'<text x="{x + 21}" y="181.5" class="f">{escape(lang)}</text>')
        x += w + 8
    stars = r.get("stargazers_count", 0)
    w = 30 + len(str(stars)) * 7
    foot += (f'<rect x="{x}" y="166" width="{w}" height="22" rx="11" fill="#ffffff" fill-opacity="0.08" stroke="#ffffff" stroke-opacity="0.12"/>'
             f'<text x="{x + 10}" y="181.5" class="f">★ {stars}</text>')
    if (r.get("homepage") or "").strip():
        foot += (f'<rect x="338" y="164" width="88" height="26" rx="13" fill="url(#a)"/>'
                 f'<text x="382" y="181.5" class="l" text-anchor="middle">Live ↗</text>')
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="450" height="210" viewBox="0 0 450 210">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#111827"/><stop offset="1" stop-color="#1e1b4b"/></linearGradient>
<linearGradient id="a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="{a1}"/><stop offset="1" stop-color="{a2}"/></linearGradient>
<radialGradient id="g" cx="1" cy="0" r="0.9"><stop offset="0" stop-color="{a2}" stop-opacity="0.28"/><stop offset="1" stop-color="{a2}" stop-opacity="0"/></radialGradient>
<clipPath id="c"><rect width="450" height="210" rx="16"/></clipPath>
<style>.t{{font:700 18px {FONT};fill:#f9fafb}}.s{{font:500 12px {FONT};fill:#a5b4fc}}.d{{font:400 13.5px {FONT};fill:#cbd5e1}}.f{{font:500 12px {FONT};fill:#e5e7eb}}.l{{font:700 12.5px {FONT};fill:#ffffff}}.e{{font:24px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif}}</style>
</defs>
<g clip-path="url(#c)">
<rect width="450" height="210" fill="url(#bg)"/>
<rect width="450" height="210" fill="url(#g)"/>
<rect width="450" height="5" fill="url(#a)"/>
</g>
<rect x="0.5" y="0.5" width="449" height="209" rx="16" fill="none" stroke="#ffffff" stroke-opacity="0.10"/>
<rect x="24" y="24" width="44" height="44" rx="12" fill="url(#a)" fill-opacity="0.22" stroke="url(#a)" stroke-opacity="0.6"/>
<text x="46" y="55" class="e" text-anchor="middle">{emoji}</text>
<text x="82" y="43" class="t">{escape(title)}</text>
<text x="82" y="62" class="s">{escape(OWNER)}/{escape(r["name"])}</text>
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
    cells.append(f'<a href="{r["html_url"]}"><img src="cards/{n}.svg" width="48%" alt="{alt}"></a>')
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
