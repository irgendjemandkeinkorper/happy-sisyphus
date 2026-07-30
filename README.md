# Happy Sisyphus

A practical reparsing of Albert Camus's *The Myth of Sisyphus* — the four parts plus the Kafka appendix, each in three reading registers (plain / standard / academic), two essays, a glossary, steelmanned objections, contemporary applications, a full-text search, and an alignment reader.

Forked from [Pedagogy Unbound](https://pedagogy.neintruths.com)'s reparsing template — see that repo's `TEMPLATE.md` for the engine/content schema this site is built on.

## Structure

- `react-app/` — the canonical source:
  - `index.html` — the `<x-dc>` template + inline `Component extends DCLogic` logic (routing, search index, register/light state). Unmodified from the template — book-agnostic.
  - `support.js` — the `dc-runtime`. Generated output — don't hand-edit.
  - `content/book.js` — site-level config: title, hero copy, front-matter walkthrough, citation strings.
  - `content/core.js` — the glossary and the five chapters (Camus's four parts plus the Kafka appendix), each with a codification plate, sections in three registers, application cases, and objections.
  - `content/apparatus.js` — two essays (on the argument's logical status, and on the break with Sartre/The Rebel) plus five articles: where to start, a timeline of Camus's life, reception and afterlives, a concordance back to your own copy, and a shelf of public-domain texts making an overlapping case.
  - `content/expand.js` — upgrades every chapter's bare objections into full steelman exchanges (objection → Camusian reply → rejoinder).

## Running it locally

```bash
cd react-app && python3 -m http.server 8000
```

Open `http://localhost:8000/`.

## A note on the subject matter

Part One of the source text treats suicide as a serious philosophical question, and this site's reparsing follows it there directly. This site is commentary, not care, and is not a substitute for professional support. The "start" article's second reader-type section says this more fully and links nowhere else — it's meant to be read before anything else if that's why you're here.

## Origin

Content authored for this site; not reproduced from Camus's text beyond short phrases quoted for identification (most unavoidably, the book's last line). Forked from the Pedagogy Unbound reparsing template — see [`TEMPLATE.md`](https://github.com/irgendjemandkeinkorper/pedagolical-imperative/blob/main/TEMPLATE.md) in that repo for the schema and fork checklist this site follows.
