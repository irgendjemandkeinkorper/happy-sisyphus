# Happy Sisyphus

A practical reparsing of Albert Camus's *The Myth of Sisyphus* — the four parts plus the Kafka appendix, each in three reading registers (plain / standard / academic), two essays, a glossary, steelmanned objections, contemporary applications, a full-text search, and an alignment reader.

Live at **https://sisyphus.neintruths.com**.

Forked from [Pedagogy Unbound](https://pedagogy.neintruths.com)'s reparsing template — see that repo's `TEMPLATE.md` for the engine/content schema this site is built on.

## Structure

- `react-app/` — the canonical source, and what local dev runs against:
  - `index.html` — the `<x-dc>` template + inline `Component extends DCLogic` logic (routing, search index, register/light state). Unmodified from the template — book-agnostic.
  - `support.js` — the `dc-runtime`. Generated output — don't hand-edit.
  - `content/book.js` — site-level config: title, hero copy, front-matter walkthrough, citation strings.
  - `content/core.js` — the glossary and the five chapters (Camus's four parts plus the Kafka appendix), each with a codification plate, sections in three registers, application cases, and objections.
  - `content/apparatus.js` — two essays (on the argument's logical status, and on the break with Sartre/The Rebel) plus five articles: where to start, a timeline of Camus's life, reception and afterlives, a concordance back to your own copy, and a shelf of public-domain texts making an overlapping case.
  - `content/expand.js` — upgrades every chapter's bare objections into full steelman exchanges (objection → Camusian reply → rejoinder).
- `wp-theme/happy-sisyphus/` — a minimal WordPress passthrough theme that serves `react-app/` on the `wp-multisite` network at `sisyphus.neintruths.com`, following the exact same pattern as Pedagogy Unbound's `wp-theme/`:
  - `index.php` streams `index.html` verbatim for every request — there's only one template.
  - `support.js` and `content/*.js` are copied in and referenced by **absolute theme URL** (`/wp-content/themes/happy-sisyphus/...`), served directly by Apache rather than routed through PHP. `react-app/`'s own copies use relative paths for local dev.

## Running it locally

```bash
cd react-app && python3 -m http.server 8000
```

Open `http://localhost:8000/`.

## Updating the live site

1. Edit content in `react-app/content/*.js` (or the template/logic in `react-app/index.html`).
2. Test locally (above).
3. Copy the updated files into the theme, rewriting the asset paths to absolute theme URLs, then ship:

```bash
cp react-app/support.js wp-theme/happy-sisyphus/support.js
cp react-app/content/*.js wp-theme/happy-sisyphus/content/
python3 -c "
html = open('react-app/index.html', encoding='utf-8').read()
html = html.replace('src=\"./support.js\"', 'src=\"/wp-content/themes/happy-sisyphus/support.js\"')
for f in ('core.js', 'expand.js', 'apparatus.js', 'book.js'):
    html = html.replace(f'./content/{f}', f'/wp-content/themes/happy-sisyphus/content/{f}')
open('wp-theme/happy-sisyphus/index.html', 'w', encoding='utf-8').write(html)
"

cd wp-theme
python3 -c "
import zipfile, os
with zipfile.ZipFile('happy-sisyphus.zip', 'w', zipfile.ZIP_DEFLATED) as z:
    for root, dirs, files in os.walk('happy-sisyphus'):
        for f in files:
            path = os.path.join(root, f)
            z.write(path, path)
"
scp happy-sisyphus.zip hetzner:/tmp/
ssh hetzner "sudo -u www-data wp --path=/var/www/neintruths.com theme install --force /tmp/happy-sisyphus.zip"
curl -sI https://sisyphus.neintruths.com | head -1
```

No database content lives on the box for this site beyond the subsite entry itself — it's a static passthrough, so re-deploying is just re-installing the theme (already active on the `sisyphus` subsite; installing overwrites its files in place).

The subsite itself was created once via the `wp-multisite` network's launch script (`ssh hetzner 'cd /root/wp-multisite && sudo ./new-site.sh sisyphus "Happy Sisyphus"'`) and the theme activated on it specifically with `wp --url=https://sisyphus.neintruths.com theme activate happy-sisyphus` — see that repo's `LAUNCH-SITES.md` for the wider network.

## A note on the subject matter

Part One of the source text treats suicide as a serious philosophical question, and this site's reparsing follows it there directly. This site is commentary, not care, and is not a substitute for professional support. The "start" article's second reader-type section says this more fully and links nowhere else — it's meant to be read before anything else if that's why you're here.

## Origin

Content authored for this site; not reproduced from Camus's text beyond short phrases quoted for identification (most unavoidably, the book's last line). Forked from the Pedagogy Unbound reparsing template — see [`TEMPLATE.md`](https://github.com/irgendjemandkeinkorper/pedagolical-imperative/blob/main/TEMPLATE.md) in that repo for the schema and fork checklist this site follows.
