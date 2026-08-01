export const BOOK = {
  siteTitle: "Paper / Trail",
  tagline: "field notes for difficult research",
  downloadSlug: "paper-trail-notes",
  citation: "Laban, Schnabel & Neville, LLMs Corrupt Your Documents When You Delegate (arXiv:2604.15597, 2026)",
  notesTitle: "Notes · Paper / Trail",

  hero: {
    kicker: "Paper / Trail · first field note",
    chips: ["claim", "method", "signal"],
    chipsSubline: ["read the wager", "follow the test", "check the limits"],
    pullQuote: "The paper's warning is simple: a model can complete each edit plausibly and still leave the document worse after the whole workflow.",
    lede: "This is a guided reading of a 36-page preprint from Microsoft Research. It translates the paper's benchmark, round-trip evaluation, results, and caveats into a sequence you can inspect without pretending the abstract is the whole argument."
  },

  aboutBox: {
    label: "About this field note",
    paras: [
      "Paper / Trail is a companion, not a replacement for the paper. The source is a preprint marked <i>under review</i>; this site separates what the authors measure from what the results might mean.",
      "The first case study is <a href=\"https://arxiv.org/pdf/2604.15597\" target=\"_blank\" rel=\"noreferrer\">LLMs Corrupt Your Documents When You Delegate</a>. It introduces DELEGATE-52, a benchmark spanning 52 professional domains and 19 language models, then evaluates degradation across 20 delegated interactions.",
      "Read in Plain mode for the shortest path, Standard for the paper's vocabulary, or Academic for methodological pressure-testing. Use the alignment reader when you have the PDF open beside you."
    ]
  },

  frontMatter: [
    { n: "01", title: "How to read a paper here", paras: ["Every paper gets four layers: the wager, the machinery, the result, and the boundary around the result. The point is not to make research feel effortless; it is to make the difficult parts visible in the right order."], list: ["Claim: what the authors want you to believe.", "Method: what they built or measured to support it.", "Signal: the result that carries the paper's weight.", "Limits: what the design cannot establish, yet."] },
    { n: "02", title: "The first paper", paras: ["This paper studies delegated editing: a person gives an LLM a document, asks for a transformation, then asks for the inverse transformation. If the model preserves the document, the round trip should return to the starting point. If small losses compound, the document drifts."], list: ["Domain: long-horizon human–AI interaction.", "Dataset: DELEGATE-52, 310 work environments across 52 domains.", "Headline result: frontier models lose about 25% of document content after 20 interactions on average."] },
    { n: "03", title: "A note on confidence", paras: ["The paper is strongest as a warning about long workflows and evaluation length. It is weaker as a direct forecast of what every real-world agent will do: the authors simulate reversible tasks in a text-only harness, and the benchmark's scores depend on domain-specific parsers and similarity functions."], list: ["Status: preprint, under review.", "Use the claims as evidence, not as settled law.", "Follow the source links and inspect the appendices when a result matters to your work."] }
  ],

  footerNote: "A reading companion to a preprint. Claims belong to the authors; interpretations are labeled as such.",
  appsCaption: "The paper's result is most useful when translated into a decision: where should a human review, checkpoint, or refuse to delegate?",
  steelCaption: "The objection at full strength, the best defense of the paper, and what remains unresolved.",
  replyLabel: "The strongest defense"
};
