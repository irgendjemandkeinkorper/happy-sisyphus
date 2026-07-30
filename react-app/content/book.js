/* Book-level configuration for this fork of the reparsing template.
   See TEMPLATE.md in the pedagogy-unbound repo this was forked from for the
   full schema. */

export const BOOK = {
  siteTitle: "Happy Sisyphus",
  tagline: "a practical reparsing of Camus's The Myth of Sisyphus",

  downloadSlug: "happy-sisyphus-notes",
  citation: "Albert Camus, The Myth of Sisyphus (Le Mythe de Sisyphe, 1942; O'Brien trans. 1955)",
  notesTitle: "Notes · Happy Sisyphus",

  hero: {
    kicker: "Happy Sisyphus · a practical reparsing",
    chips: ["push", "roll", "walk"],
    chipsSubline: [],
    pullQuote: "Camus does not spend this book asking whether life has meaning. He spends it asking what follows once you already suspect it doesn't.",
    lede: "The myth itself takes four sentences to tell: a man is condemned by the gods to push a boulder up a mountain forever, and it always rolls back down before he reaches the top. Camus is not especially interested in the push. He is interested in the walk back down — the pause when Sisyphus knows exactly what is about to happen again, and has nothing left to do but think about it. That pause is where the whole book actually lives."
  },

  aboutBox: {
    label: "About the text on this site",
    paras: [
      "<i>The Myth of Sisyphus</i> is still in copyright, so Camus's sentences are not reproduced here at length. Short phrases are quoted only where the phrase itself is the thing under discussion — most unavoidably, the book's last line. What you get instead is the whole argument reparsed section by section in three registers, two essays on whether the reasoning actually holds together as reasoning, and commentary on where the case lands in 2026.",
      "To navigate your own copy, use the <a href=\"#concordance\">concordance</a> — the phrase to search for and roughly where it sits. The <a href=\"#reader\">alignment reader</a> puts a passage you paste beside the reparsing, in memory, in your own browser. The <a href=\"#canon\">lit shelf</a> holds public-domain texts making an overlapping case, including the Dostoevsky novel this book borrows a character from.",
      "Every objection here is given in a steelman exchange: the objection at full strength, the best available Camusian reply, and the rejoinder. Several rejoinders go against him."
    ]
  },

  frontMatter: [
    { n: "01", title: "How this site is built",
      paras: ["Four things are happening, and they are kept visually separate on purpose.",
        "The codification plate at the top of each chapter is a single image built around one contradiction in that chapter's argument — decode it before you read a word, if you like."],
      list: ["The reparsing. Camus's argument, section by section, in your choice of register — Plain, Standard, or Academic. The choice persists as you move between pages.",
        "Practical reparsing. Where the argument lands now: bullshit jobs, existential therapy, gig-economy piecework, hustle culture, doomscrolling, algorithmic bureaucracy. Each case gets a verdict, including partly and genuinely open.",
        "Steelman exchanges. The objection at full strength, the best Camusian reply, and the rejoinder. Several rejoinders go against him.",
        "Two essays on the philosophy underneath: whether the book's central argument is actually a logical argument or a mood dressed as one, and what changed when Camus wrote a very different book nine years later."] },
    { n: "02", title: "Where the book came from",
      paras: ["Camus wrote this in Nazi-occupied France, alongside <i>The Stranger</i> and the play <i>Caligula</i> — the three works he called his \"cycle of the absurd.\" He was twenty-eight, tubercular, working as a journalist, and about to join the Resistance newspaper <i>Combat</i>. The book was published in Paris in 1942, under occupation, by a publisher who had it read for anything the German censors might object to. Nothing about the absurd, evidently, troubled them; a page contesting Franz Kafka's Jewish ancestry did, and had to be dropped from the first edition. It was restored later as the closing appendix.",
        "Camus insisted for the rest of his life that he was not an existentialist, and that this book was not a philosophy of despair. Both claims are contested on this site — not dismissed, contested.",
        "The book made a nineteen-word sentence, its last one, one of the most quoted lines in twentieth-century writing, and one of the least agreed-upon in what it actually licenses. The full sequence, including the very public argument with Jean-Paul Sartre it eventually helped cause, is on the timeline page."] },
    { n: "03", title: "What this site is not",
      paras: ["It is not the book, it is not a substitute for the book, and it is not neutral about the book. The stance is sympathetic and auditing: hold Camus to his own stated standard — that reasoning about the absurd has to stay logical, not become another leap of faith in disguise — and report what happens, including where the result goes against him.",
        "It is also written more than eighty years after a book about a specific moment: a French Algerian in his twenties, under occupation, with a terminal-feeling diagnosis, trying to work out whether that combination of facts was a reason to stop. Read the site's application cases as translations across that distance, not as claims that the distance doesn't matter."] }
  ],

  footerNote: "Commentary written for this site. Camus's text is in copyright and is not reproduced here at length. Use the <a href=\"#concordance\">concordance</a> to find these arguments in your own copy.",

  appsCaption: "Cases are judged on Camus's own terms: does the case actually keep the absurd alive — hold the tension without resolving it — or does it quietly commit one of the two suicides, physical or philosophical. Verdicts include the ones that go against him.",
  steelCaption: "The objection at full strength, then the best available Camusian answer, then the rejoinder. Several rejoinders concede.",
  replyLabel: "The Camusian reply"
};
