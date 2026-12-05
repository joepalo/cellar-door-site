# Cellar Door Hospitality website: rules for AI agents and contributors

Read this before changing anything. It applies to Claude, Codex, Antigravity and people.

## What this is

The website for Cellar Door Hospitality at https://cellardoorhospitality.co.uk: free tools for independent pubs, and Joe Palombella's portfolio of AI-built work. Plain static HTML and CSS with no build step and no JavaScript framework. GitHub Pages deploys `main` automatically, usually within a minute or two of a push. The app itself lives in a separate repo (`Joepalo/pub-audit-`) at audit.cellardoorhospitality.co.uk.

## Non-negotiables

1. **No real company data.** No employer names, figures, forms, wording or staff details anywhere. Screenshots use fictional sample data only.
2. **No fake reviews or testimonials.** No invented quotes, ratings or user numbers. Only claim what's true and checkable.
3. **Privacy.** No cookies, ad trackers or third-party fonts. If analytics are added, they must be cookie-free (e.g. Cloudflare Web Analytics), and the privacy page must say so.
4. **Legal and money content** (tipping law, GP, compliance) must be checked against current GOV.UK or legislation.gov.uk sources and say it's guidance, not advice.

## Layout

| Path | What |
|---|---|
| `index.html` | Home |
| `pub-audit/`, `free-tools/`, `pub-audit-checklist/`, `pub-opening-closing-checklist/`, `tronc-calculator/`, `gp-calculator/` | Landing pages (SEO) |
| `work/pub-audit/` | Case study |
| `privacy/` | Privacy policy |
| `css/site.css` | All styles |
| `img/badges/` | Beer-mat tool badges (SVG, text outlined) |
| `img/screens/` | App screenshots (720 × 1480 WebP, fictional data) |
| `img/og/` | Share images per page (1200 × 630) |
| `downloads/` | Free editable PDFs |
| `sitemap.xml`, `robots.txt` | For search engines |

## Adding or changing a page

Copy the structure of an existing landing page, and make sure it has:
- a unique `<title>` (about 60 characters or fewer) and meta description (about 160 or fewer)
- `<link rel="canonical">` with the full `https://cellardoorhospitality.co.uk/...` address
- Open Graph and Twitter tags, with its own image in `img/og/`
- JSON-LD structured data (Organization, plus WebApplication or BreadcrumbList where it fits) that parses as valid JSON
- exactly one `<h1>`, alt text on meaningful images, and `alt=""` on decorative ones
- links in the nav or footer, and an entry in `sitemap.xml`

Then check it at 390 px and 320 px wide (nothing should scroll sideways), check every internal link returns 200, fetch the latest remote, commit on a scoped branch with a clear message, and open a pull request. Merge only with Joe's release approval.

## Design rules (brand)

- "Loud outside, calm inside". Hatch stripes, the slab logo and beer-mat badges; calm, readable content.
- Colours: ink `#1C1F24`, paper `#F4ECDD`, mustard `#F2BC42`, pink `#C84B7A` (text `#8C2852`), orange `#EE7D2C`.
- Fonts (self-hosted, OFL): Alfa Slab One for display, Work Sans for text.
- Background: a subtle paper grain (`img/paper-grain.jpg`, made from a CC0 ambientCG texture).
- No characters, mascots, stock photos of people or AI-generated imagery. Type and pattern only.
- Writing: plain UK English, sentence case, short sentences, no hype. Sign-off: "Built from the other side of the bar".

## Coordinated development
Before starting, read the current private coordination materials supplied by Joe, claim the scoped task, fetch the current remote, and use a separate branch/worktree. Never modify another agent's assigned files or shared checkout. Publish a uniquely named dated handover with base SHA, branch, changes, tests, gaps and next action; use issues and pull requests for review. Do not expose private coordination details in public repositories. Do not merge or push public release changes to main without Joe's explicit approval for that release. No force pushes or destructive resets. If coordination materials are inaccessible, ask Joe or Francois for the current task scope rather than guessing.
