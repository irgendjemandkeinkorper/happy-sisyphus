export const ESSAYS = [];

export const PAGES_ADD = [
  {
    id: "start", nav: "Where to start", navsub: "A five-minute route through the paper", kind: "article", title: "Where to start with this paper", standfirst: "You do not need to read 36 pages linearly to understand the wager. Start with the claim, then inspect the round trip, then ask what the score is actually measuring.",
    sections: [
      { n: "01", title: "The five-minute route", paras: ["Read the front matter for the paper card. Then open 01 · The claim and read sections 1.1 and 1.2. Jump to 02 · The method for the round-trip diagram. Finish with 04 · The boundary before you use the headline number in an argument."], list: ["Claim: delegation can silently corrupt documents.", "Mechanism: reversible edits make drift observable.", "Signal: degradation compounds over 20 interactions.", "Boundary: this is controlled benchmark evidence, not a universal failure rate."] },
      { n: "02", title: "Questions to carry into the PDF", paras: ["What does the benchmark count as content? Which domains are easiest or hardest? How much of the result comes from the model, and how much from the task design? Where do the authors distinguish direct measurement from interpretation?"], list: ["Look for the exact reconstruction metric in Section 2.2.2.", "Compare the headline average with the domain and model tables.", "Read the appendices if you care about parser validation or task realism."] },
      { n: "03", title: "The paper's argument in one sentence", paras: ["Long delegated workflows deserve their own reliability tests because a model can look competent at each step while the document it is editing quietly drifts away from the original."], list: ["My reading: the evaluation idea is more durable than any one model ranking."] }
    ]
  },
  {
    id: "reception", nav: "Paper in context", navsub: "What it joins, and what it adds", kind: "article", title: "Paper in context", standfirst: "This paper sits at the intersection of long-horizon agents, document fidelity, and evaluation without a human reference answer.",
    sections: [
      { n: "01", title: "It is not another chatbot benchmark", paras: ["Many evaluations ask whether a model answers a prompt correctly. This one asks whether a model can carry a state forward and back through a sequence of edits without losing the structure that was already there."] },
      { n: "02", title: "The distinctive move", paras: ["The round-trip relay turns reversible work into a measuring instrument. The benchmark's value is that it makes accumulation visible: the interaction history is part of the test, not background noise."] },
      { n: "03", title: "Why scientists may care", paras: ["Scientific work often depends on structured artifacts whose correctness is not captured by fluent prose. Think data tables, code, chemical structures, protocols, instrument configurations, or figure source files. The paper does not validate those workflows directly, but it gives a reason to test them over longer horizons."] }
    ]
  },
  {
    id: "timeline", nav: "Paper anatomy", navsub: "Abstract → benchmark → result → limits", kind: "article", title: "Paper anatomy: how the argument is assembled", standfirst: "A map of the paper's sequence, so you can return to the source with a sense of what each section is doing.",
    sections: [
      { n: "01", title: "Abstract and introduction", paras: ["Establish the trust problem, name DELEGATE-52, introduce the round-trip relay, and preview the main result: degradation after long delegated workflows."] },
      { n: "02", title: "Benchmark construction", paras: ["Define work environments, domains, edit pairs, distractor context, and the domain-specific parsing and scoring pipeline."] },
      { n: "03", title: "Experiments and results", paras: ["Run 19 models across the environments, plot reconstruction scores as interactions accumulate, then test how document size, workflow length, distractors, and an agentic harness affect performance."] },
      { n: "04", title: "Appendices", paras: ["The appendices carry much of the paper's credibility work: validation of parsers and metrics, task construction, model details, and limitations. If you are evaluating the paper rather than just learning its headline, the appendices are not optional."] }
    ]
  },
  {
    id: "concordance", nav: "Concordance", navsub: "Find the source passage", kind: "article", title: "Concordance: where to look in the PDF", standfirst: "Use the paper's own section headings to move between this guide and the source.",
    sections: [
      { n: "01", title: "The wager", paras: ["Source: Abstract and Section 1, Introduction. Look for the definition of delegated work, the 25% and 50% figures, and the claim that short interactions underestimate long-horizon failure."] },
      { n: "02", title: "The round trip", paras: ["Source: Section 2.1, Evaluating Without References. Figure 2 is the compact version of the method: seed, forward edit, backtranslation, compare."] },
      { n: "03", title: "The benchmark", paras: ["Source: Section 2.2 and Figure 3. This is where the 52 domains, five categories, work environments, seed documents, edit tasks, and distractors are defined."] },
      { n: "04", title: "The score", paras: ["Source: Sections 2.2.2 and 2.2.3. Read the recipe example in Figure 5 for the intuition behind domain parsing and weighted semantic equivalence."] },
      { n: "05", title: "The results", paras: ["Source: Section 4.1 onward. Start with the model-by-interaction table, then read the domain breakdown and the targeted experiments on size, length, distractors, and agentic tool use."] }
    ]
  },
  {
    id: "toolkit", nav: "Reading toolkit", navsub: "Questions for your next paper", kind: "article", title: "A small toolkit for reading research", standfirst: "The reusable part of this project is a set of questions you can apply to the next paper, even when the subject changes.",
    sections: [
      { n: "01", title: "Claim", paras: ["What is the paper asking me to update? Is the contribution a new object, a new measurement, a new dataset, a new explanation, or a new synthesis?"] },
      { n: "02", title: "Mechanism", paras: ["What had to be true for the result to appear? Which choices in the design make the claimed signal observable, and which choices might also create it?"] },
      { n: "03", title: "Comparison", paras: ["What is the baseline? What would a weak, strong, or irrelevant comparison look like? Are averages hiding domain, subgroup, or tail-risk differences?"] },
      { n: "04", title: "Boundary", paras: ["What does the evidence not touch? A strong reading preserves the useful result and the conditions that limit it at the same time."] }
    ]
  },
  {
    id: "canon", nav: "Related work", navsub: "Adjacent ideas to follow", kind: "article", title: "Related ideas worth following", standfirst: "A short shelf for the questions this paper opens rather than closes.",
    sections: [
      { n: "01", title: "Long-horizon evaluation", paras: ["Search the literature on long-horizon task completion, agent reliability, and compounding error. The key connection is that duration changes the failure surface."] },
      { n: "02", title: "Document and code integrity", paras: ["Look toward program repair, regression testing, provenance, version control, and data validation. These fields already treat preservation as a first-class property rather than an afterthought."] },
      { n: "03", title: "Scientific reproducibility", paras: ["A scientific workflow is more than a final paragraph. Data, code, parameters, units, and transformations all form a chain. The paper's warning becomes especially concrete when that chain is hard to inspect manually."] }
    ]
  },
  {
    id: "biblio", nav: "Bibliography", navsub: "The source and its artifacts", kind: "article", title: "Source & artifacts", standfirst: "The minimum reference shelf for this field note.",
    sections: [
      { n: "01", title: "Primary source", paras: ["Philippe Laban, Tobias Schnabel, and Jennifer Neville. “LLMs Corrupt Your Documents When You Delegate.” arXiv:2604.15597, 17 April 2026. Preprint, under review."], list: ["PDF: https://arxiv.org/pdf/2604.15597", "Abstract page: https://arxiv.org/abs/2604.15597"] },
      { n: "02", title: "Released benchmark", paras: ["The paper points readers to the microsoft/DELEGATE52 dataset and benchmark artifacts. Check the source paper for the current repository location and license details before reusing the data."] },
      { n: "03", title: "Citation practice", paras: ["When you use this guide, cite the paper for the findings and describe this site as a secondary reading companion. Do not cite the guide as if it were the experiment."] }
    ]
  }
];

export const ARTICLE_NOTE = "This companion summarizes and interprets a preprint. Read the source for the complete methods, results, citations, and appendices.";
