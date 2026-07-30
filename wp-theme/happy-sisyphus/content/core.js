export const GLOSSARY = {
  absurd:["The absurd","Not a property of the world alone, and not a property of the mind alone, but the relation between them: the human demand that things make sense, met by a world that simply doesn't answer. Camus calls it a divorce, not a fact about either party."],
  suicide:["Suicide","Camus's name for the response that ends the confrontation by ending one of its two parties. He treats whether to do this as the one philosophical question that is actually serious, and then argues against the answer people usually reach."],
  philosuicide:["Philosophical suicide","Camus's term for thinkers who see the absurd clearly and then leap past it into a transcendent order — God, essence, hope — that resolves the tension instead of living inside it. Kierkegaard, Chestov and Husserl are his named examples."],
  leap:["The leap","The move Camus accuses the philosophers of existence of making: from the honest observation that reason hits a wall, to the claim that something beyond reason therefore answers the demand reason couldn't. He calls it intellectually dishonest, whatever hope it buys."],
  revolt:["Revolt","The alternative to both suicides: refusing to resolve the absurd in either direction, and refusing to stop noticing it. Not a single act but a stance kept up moment to moment."],
  freedom_absurd:["Absurd freedom","What's left once you give up hope of ultimate meaning: freedom from the future, since no plan is being fulfilled, and total presence to whatever time remains."],
  lucidity:["Lucidity","Clear-sightedness about the situation, held without flinching into either despair or false comfort. For Camus it functions almost as a virtue — the discipline the whole book argues for."],
  donjuan:["Don Juanism","Camus's first absurd exemplar: a man who loves completely and repeatedly, refusing to let any single love become the love that gives his life a final meaning, because that would smuggle transcendence back in through romance."],
  absurdman:["The absurd man","Camus's umbrella term for someone who draws revolt, freedom and passion out of lucid awareness of the absurd, and lives them without appeal to anything beyond."],
  kirilov:["Kirilov","A character from Dostoevsky's The Possessed who reasons that if there is no God, he himself has become God, and that only suicide can prove his total freedom. Camus reads him as the clearest case of a fatal error — using absurd premises to justify literal death."],
  nostalgia_unity:["Nostalgia for unity","The craving the absurd frustrates: not a wish for any particular truth, but a wish that truth, meaning and the self add up to one coherent whole. Camus treats the craving as real and the world's refusal to satisfy it as also real."],
  absurd_creation:["Absurd creation","Making art with full awareness that it explains nothing, proves nothing, and outlives no one for certain — Camus's proposed answer to whether an absurd life can still make things."],
  without_appeal:["Without appeal","Camus's recurring standard for living the absurd honestly: no higher court — no God, no historical destiny, no future self — to which the present can be deferred or excused."],
  absurd_walls:["Absurd walls","Camus's name for the moments the confrontation becomes unavoidable: a habitual gesture suddenly seen from outside, a stage set collapsing, the vertigo of realizing tomorrow was never guaranteed."],
  revolt_political:["Revolt vs. rebellion","The distinction Camus's later book The Rebel draws out of this one: the private, moment-to-moment revolt described here, versus a collective, political rebellion against a shared injustice. Critics asked whether the first quietly licenses indifference to the second."],
  quantity_ethic:["Quantity over quality","Camus's proposed ethic for an absurd life: since no experience outranks another in the absence of ultimate meaning, the measure of a life becomes how much of it you were conscious for, not what it accomplished."]
};

export const CH = [
{
  id:"ch1", num:"Part One", title:"An Absurd Reasoning",
  standfirst:"The chapter that decides everything after it: whether suicide is a reasonable response to a meaningless world, why Camus thinks the leap of religious or philosophical faith is a form of cheating, and what's left once both exits are refused.",
  codif:{
    caption:"Codification 1 — the wall and the door that doesn't open",
    prompt:"The door is real. So is the wall around it. Which one is the problem?",
    note:"Camus calls these moments \"absurd walls\" — a routine gesture suddenly seen from outside, the stage set of a life abruptly visible as a set. They arrive, he insists, without warning and without being asked for.",
    svg:`<svg viewBox="0 0 200 200" role="img" aria-label="A closed door set into a plain wall, with a small figure standing before it">
      <g fill="none" stroke="var(--ink)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <rect x="40" y="24" width="120" height="152" rx="2"/>
        <rect x="80" y="64" width="40" height="112" rx="2"/>
        <circle cx="88" cy="120" r="2.6" fill="var(--ink)" stroke="none"/>
      </g>
      <g fill="none" stroke="var(--violet)" stroke-width="2.2" stroke-linecap="round">
        <circle cx="150" cy="150" r="10"/>
        <path d="M150 160v22M140 172l10 10 10-10"/>
      </g>
      <g stroke="var(--stamp)" stroke-width="1.2" stroke-dasharray="3 5" fill="none">
        <path d="M100 64V20"/>
      </g>
    </svg>`
  },
  sections:[
    { n:"1.1", title:"Why suicide is the one serious question",
      plain:"Camus opens by saying the only real philosophical question is whether to keep living. Everything else — whether the world has three dimensions, whether categories of thought are real — comes after that one. He isn't recommending suicide. He's saying the question deserves to be taken exactly that seriously, and then he's going to argue against the answer people usually reach when they take it seriously.",
      standard:"Judging whether life is or is not worth living, Camus says, is answering the fundamental question of philosophy — prior to whether the world has three dimensions or the mind nine or twelve categories. This is a claim about priority, not an endorsement: he is establishing that the stakes of the inquiry are as high as they can be, before he examines the absurd feeling and the reasoning built on it. The rhetorical move is deliberate. Nothing that follows is allowed to be merely academic once this opening line has been stated.",
      academic:"The opening gambit is best read as establishing stakes rather than as itself an argument: a claim about the ordering of philosophical questions that licenses treating the ensuing analysis as urgent rather than speculative. Camus is also careful, early, to distinguish the absurd as felt sentiment from the absurd as an articulable notion — the sentiment is common and largely inarticulate, the notion is what the book undertakes to define with some precision. The distinction matters, because much of the chapter's persuasive force depends on the reader recognizing the sentiment before accepting the notion." },
    { n:"1.2", title:"The absurd is a relationship, not a fact",
      plain:"The absurd isn't sitting out there in the world by itself — the world doesn't care one way or the other. And it isn't only in your head either, since the craving for things to make sense is real. It's the friction between wanting the world to add up and the world simply not answering.",
      standard:"Camus is careful to locate the absurd relationally rather than substantively: not a property of the world (which is merely indifferent, not malicious or absurd on its own) and not a property of the mind alone (which genuinely does crave unity and explanation), but the confrontation between the two — what he calls a divorce. This is the concept he names nostalgia for unity: the human wish that truth, meaning and self cohere into one intelligible whole, met by a world that offers no such assurance.",
      academic:"The relational definition is doing careful philosophical work: it lets Camus remain agnostic about the world's ultimate nature — he need not claim the universe is irrational in itself, only that it fails to answer a specific demand — while still treating the resulting tension as fully real rather than a mere confusion to be therapeutically dissolved. This distinguishes his position from both cosmic pessimism (which locates the problem in the world) and reductive naturalism (which would dissolve the demand for unity as an error to be corrected). The absurd, on this account, cannot be resolved by better information about the world, because it was never a claim about the world in the first place." },
    { n:"1.3", title:"Philosophical suicide: the leap Camus won't take",
      plain:"Some thinkers notice the same wall Camus does and then jump straight over it — into faith, or some larger meaning that explains everything after all — and call the jump an achievement. Camus says that's death by a different route: it ends the very tension the thinker was supposed to be honest about.",
      standard:"Camus catalogues several philosophers of existence — Kierkegaard, Chestov, Jaspers, and, in a more qualified case, Husserl — as having diagnosed the absurd accurately and then escaped it by an act of faith dressed as a further conclusion. He calls this philosophical suicide: not literal death, but the death of the honest confrontation, replaced by exactly the transcendent guarantee that reason was supposed to have ruled out. The objection is not to religious belief as such but to presenting an unreasoned leap as though it were the logical terminus of reasoning.",
      academic:"The charge is that each of these thinkers correctly identifies reason's limit and then illegitimately treats the limit itself as evidence for what lies beyond it — deriving a positive transcendent claim from reason's own admission of defeat. Camus's reading of Husserl is the most qualified: he credits phenomenology's return to concrete lived experience as compatible with an absurd sensibility, but accuses the move toward eidetic essences of smuggling a version of Platonism back in. Whether this is a fair reading of Kierkegaard or Husserl specifically is a serious scholarly question this site takes up directly in the objections below and in Essay One — Camus's own presentation states the charge with more confidence than the individual cases obviously bear." },
    { n:"1.4", title:"Absurd freedom: revolt, freedom, passion",
      plain:"If you refuse both exits — ending your life, or leaping to faith — what's left is living fully awake, moment to moment, without waiting for some later payoff. Camus names three things that follow from that: staying in the tension instead of resolving it, being free of any future you're obligated to, and living as much and as consciously as you can, since nothing outranks anything else once ultimate meaning is off the table.",
      standard:"Revolt, freedom and passion are presented as what remains once suicide and the leap are both refused: revolt as the permanent, unresolved confrontation itself; freedom as release from any future toward which the present must be sacrificed — Camus's phrase is living without appeal; passion as the resulting ethic of quantity over quality, since no experience can be shown to outrank another in the absence of a transcendent scale. The three are meant to be drawn out together, not chosen separately.",
      academic:"The three consequences are presented as though logically entailed by lucid awareness of the absurd, but the entailment is closer to an existential commitment recommended as the coherent response than a strict deduction — a point this site's first essay takes up as the central methodological question of the whole book: is An Absurd Reasoning actually reasoning, or is it a mood establishing its own premises and then discovering them confirmed? The quantity-over-quality ethic in particular imports a value claim (that consciousness or awareness is itself worth maximizing) that the chapter does not independently defend." }
  ],
  apps:[
    { t:"Existential therapy's four givens", where:"Clinical psychology",
      body:"Irvin Yalom's existential psychotherapy names death, freedom, isolation and meaninglessness as the four confrontations therapy has to help a person face rather than avoid — a diagnosis that overlaps substantially with Camus's opening chapter, arrived at independently from a clinical rather than literary tradition.",
      v:["Partial convergence","The overlap is real, but the aim differs: therapy generally works toward integration and reduced anxiety, where Camus is explicit that the tension should be kept alive, not resolved into acceptance."] },
    { t:"Bullshit jobs and absurd walls", where:"Work and organisations",
      body:"David Graeber's account of jobs whose occupants privately doubt their own necessity describes exactly the kind of moment Camus calls an absurd wall: a routine abruptly visible from outside, with no comfortable explanation on offer.",
      v:["Holds up as illustration","Graeber's proposed remedy is economic and political; Camus's is not. The case borrows his diagnostic moment, not his answer — worth keeping the two separate."] },
    { t:"Doomscrolling as an absurd wall", where:"Attention and platforms",
      body:"An undifferentiated feed with no narrative shape produces, reliably, the vertiginous \"why am I doing this\" moment Camus describes — a wall arriving not from silence but from noise with no structure.",
      v:["Extension, with a caveat","Camus's wall is private and unbidden. A feed is engineered by someone else's incentives, which changes what noticing the wall even means, and who benefits from you not noticing it."] }
  ],
  objs:[
    { t:"Suicide as the one serious question is rhetoric, not argument", where:"Logical objection",
      body:"Framing a question as the most serious one philosophy can ask is a persuasive move, not a logical one. It doesn't follow that a dramatic question is therefore the first question, and much of what this chapter calls reasoning is a mood establishing its own premises and then discovering, unsurprisingly, that they hold." },
    { t:"The reading of Kierkegaard and Husserl is uncharitable", where:"Theological and phenomenological objection",
      body:"Kierkegaard's leap in Fear and Trembling is arguably not an evasion of paradox but a more serious confrontation with it than Camus's own resolution offers — living inside contradiction rather than past it. Husserl's eidetic reduction is not obviously a claim about transcendent hope either. Camus may be flattening several distinct philosophical projects into a single move because the flattening is rhetorically convenient." }
  ],
  terms:["absurd","suicide","philosuicide","leap","nostalgia_unity"],
  prompt:"Name the last moment a routine of yours suddenly looked strange to you — the commute, the small talk, the scroll. What did you do with the moment: sit in it, or reach for an explanation that made it go away?"
},
{
  id:"ch2", num:"Part Two", title:"The Absurd Man",
  standfirst:"Three portraits of people who live Camus's ethic without ever naming it — the lover, the actor, the conqueror — and the uncomfortable arithmetic underneath all three: quantity, not quality, is the only measure an absurd life has left.",
  codif:{
    caption:"Codification 2 — three masks, none of them underneath the others",
    prompt:"If none of these is the real face, where did the real face go?",
    note:"Camus's absurd man doesn't have a true self hiding under his roles. The roles, fully inhabited one after another, are the whole of what he is — which is either liberation or a very thin kind of self, depending which chapter you trust.",
    svg:`<svg viewBox="0 0 200 200" role="img" aria-label="Three overlapping oval masks, each with a different simple expression">
      <g fill="none" stroke="var(--ink)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="70" cy="92" rx="34" ry="44"/>
        <path d="M56 88q6-6 12 0M84 88q6-6 12 0M62 110q8 8 16 0"/>
      </g>
      <g fill="none" stroke="var(--violet)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="112" cy="70" rx="34" ry="44"/>
        <path d="M98 66q6-6 12 0M126 66q6-6 12 0M104 90h16"/>
      </g>
      <g fill="none" stroke="var(--stamp)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="130" cy="120" rx="34" ry="44"/>
        <path d="M116 116q6-6 12 0M144 116q6-6 12 0M112 140q8-8 16 0"/>
      </g>
    </svg>`
  },
  sections:[
    { n:"2.1", title:"An ethic with no scale: quantity over quality",
      plain:"Once you accept that no experience is objectively better than another — since there's no God's-eye ranking to appeal to — the only thing left to maximize is how much of your life you're actually awake for, not what you achieve with it.",
      standard:"Camus proposes a transposition: ordinary ethics ranks lives by value or achievement (a good life, a life well spent); the absurd ethic drops the ranking and substitutes duration of lucid experience — how much you lived through consciously — as the only remaining measure. This deliberately empties ethics of its usual content. There is no calling one life better than another in the achievement sense; there is only more or less consciously lived.",
      academic:"The transposition moves from an axiological register (quality, value, achievement) to a phenomenal register (quantity, duration of conscious experience), and the chapter treats this move as forced by the argument's own premises rather than as a further, separately defended claim. It is not: treating consciousness or duration of awareness as worth maximizing is itself a value judgment, smuggled in exactly where the chapter claims to have dispensed with value judgments. This tension is examined directly in the objections below." },
    { n:"2.2", title:"Don Juan and the multiplication of loves",
      plain:"Camus's Don Juan doesn't move from woman to woman because he can't really love — Camus argues it's the opposite: he loves each one completely, and refuses to let any single love become the love that gives his life a final meaning, because that would be cheating the same way the philosophers in Part One cheat.",
      standard:"Against the ordinary moralizing reading of Don Juan as shallow or incapable of commitment, Camus inverts the usual judgment: fidelity to one love, elevated into the meaning of a life, is a private philosophical suicide — a leap into romantic transcendence exactly parallel to the religious leap. Promiscuity conducted with full attention, refusing to let any single instance become more than itself, is the harder discipline and the more honest one.",
      academic:"The reading is philosophically coherent on its own terms but rests on an illustration this site flags rather than passes over quietly: Camus's account requires only that no single experience be permitted to bear the weight of ultimate meaning, a logic indifferent to gender; the worked example nonetheless treats Don Juan's partners as instances of an experience he is having rather than as co-equal absurd subjects with situations of their own. The asymmetry is in the illustration, not strictly required by the argument — which does not make it costless, and is addressed at length in the objections below." },
    { n:"2.3", title:"The actor: multiplying lives instead of loves",
      plain:"An actor lives many lives in sequence, each one fully, without any of them being the one real life underneath — which is exactly the absurd man's trick, practiced for a living.",
      standard:"Camus reads the stage's essential ephemerality as a feature rather than a limitation: an actor's triumph fades by the following night, and fame built on performance is, for Camus, closer to absurd honesty than a monument meant to last, because it never pretends to outlive its own conditions.",
      academic:"The actor anticipates the account of absurd creation developed in Part Three — art and performance as ephemeral by design rather than despite the maker's intentions. It is worth noting the tension between this chapter's valorisation of ephemeral, unrepeatable performance and Camus's own subsequent career: he became one of French letters' most durable public figures, a Nobel laureate whose books remain in print eighty years on, in some evident friction with the chapter's own logic of fame that fades nightly." },
    { n:"2.4", title:"The conqueror: acting without hope of a final victory",
      plain:"The conqueror throws everything into action and struggle now, not because he expects a permanent win — history keeps overturning victories — but because acting fully, without needing the result to last, is the entire point.",
      standard:"Camus's conqueror is his answer to political and historical engagement within an absurd frame: act completely, but do not stake your reason for living on the outcome enduring, since no outcome does. This figure is meant to license struggle and resistance without smuggling back in the hope of a final, guaranteed vindication.",
      academic:"The obvious strain is biographical as much as logical: Camus wrote this chapter in 1942 while working toward the liberation of occupied France, an outcome he was in fact hoping would last. Whether \"the conqueror\" is compatible with organizing collectively toward a durable political goal — rather than merely acting intensely without attachment to results — is a question this book does not resolve, and one its author revisited nine years later in The Rebel, discussed in Essay Two." }
  ],
  apps:[
    { t:"Hustle culture and the conqueror without an ideology", where:"Work and startups",
      body:"Founder and productivity culture borrows the shape of Camus's conqueror — relentless action, no final rest — while usually smuggling back exactly the durable payoff (exit, legacy, \"impact\") the conqueror is supposed to have given up.",
      v:["Mostly a false cousin","The aesthetic matches; the psychology, still banking on a permanent win, is closer to what Camus calls hope than to revolt."] },
    { t:"Method acting and the multiplication of selves", where:"Performance",
      body:"Actors describing full, temporary inhabitation of a role, released cleanly once the run ends, closely match Camus's account of the actor's absurd discipline.",
      v:["Genuine analogue","Where it breaks down: professional actors keep a stable offstage self and a union contract behind the role. Camus's actor doesn't get one — that absence is the point being illustrated, not an oversight."] },
    { t:"Ethical non-monogamy and the Don Juan chapter", where:"Relationships",
      body:"Deliberate practice of full, non-hierarchical multiple relationships, with no partner designated \"the one,\" resembles the logic of Camus's Don Juan chapter without its unexamined asymmetry.",
      v:["Partial, and an improvement on the source","Contemporary ENM ethics generally insist on mutual subjecthood that Camus's chapter never bothers to establish for Don Juan's partners — a genuine advance on the original, worth saying plainly rather than politely skipping."] }
  ],
  objs:[
    { t:"Don Juan's women are occasions, not subjects", where:"Feminist objection",
      body:"Every exemplar in this chapter is male, and Don Juanism specifically treats the women involved as repeatable instances of an experience the man is having, never as people whose own absurd situation might differ from his. The chapter's logic doesn't strictly require this asymmetry, but its only worked example builds it in without comment or apology." },
    { t:"Quantity over quality is a hidden value judgment", where:"Ethical and logical objection",
      body:"Saying no experience outranks another, so maximize how much of it you're conscious for, smuggles in exactly the ranking it claims to refuse: it asserts that more consciousness is better than less, which is a quality claim wearing a quantity costume." }
  ],
  terms:["absurdman","donjuan","freedom_absurd","without_appeal"],
  prompt:"Pick something you do that you've let become the one thing that gives everything else meaning — a relationship, a career, a single achievement. What would it cost to hold it the way Camus's Don Juan holds a night: completely, and without asking it to be more than itself?"
},
{
  id:"ch3", num:"Part Three", title:"Absurd Creation",
  standfirst:"Can you make art once you've given up hope that it explains anything, outlasts you, or gets you anywhere? Camus's answer runs through the one character in the book who isn't his own invention: Kirilov, who reasons his way to suicide using logic Camus otherwise endorses.",
  codif:{
    caption:"Codification 3 — the half-carved stone",
    prompt:"The chisel is still there. Was the block ever going to be finished?",
    note:"Camus's absurd artist works the way Sisyphus pushes: fully, without a guarantee the shape will hold, outlast the maker, or be understood by anyone who finds it later.",
    svg:`<svg viewBox="0 0 200 200" role="img" aria-label="A roughly carved stone block, half-finished, with a chisel resting beside it">
      <g fill="none" stroke="var(--ink)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M50 170l6-90 24-36 60-4 30 30-10 100z"/>
        <path d="M76 44l40 6 20 24"/>
      </g>
      <g fill="none" stroke="var(--violet)" stroke-width="2.1" stroke-linecap="round">
        <path d="M140 150l30 20M170 170l-6 4"/>
      </g>
      <g stroke="var(--stamp)" stroke-width="1.1" stroke-dasharray="3 5" fill="none">
        <path d="M60 80h80M66 110h74"/>
      </g>
    </svg>`
  },
  sections:[
    { n:"3.1", title:"Why creation is the most absurd exercise there is",
      plain:"Making something is proof you can throw real effort at a result without controlling whether it lasts, gets understood, or matters to anyone once you're gone. Camus says that isn't a problem for the absurd life — it's the clearest expression of it.",
      standard:"Camus positions absurd creation against philosophical system-building: a novel or a painting can hold a contradiction open — describe a situation fully without resolving it into a thesis — in a way a treatise, which is obliged to conclude, generally cannot. Art becomes thought that renounces the demand to explain, which is exactly the discipline Part One asked for.",
      academic:"This is the chapter's pairing of philosophy and fiction: system-building philosophy is treated with the same suspicion as the leap, since a completed system resolves the tension the absurd requires; fiction, properly absurd, describes without concluding. The claim sets up an internal standard against which Camus's own novels are later measured, both by this site's objections and in the reception page's discussion of whether The Stranger and The Plague actually meet it." },
    { n:"3.2", title:"Kirilov's logical suicide, and why Camus won't follow him",
      plain:"Kirilov, a character borrowed from Dostoevsky, decides that since there's no God, he himself must be the highest thing there is — and that the only way to prove that total, terrifying freedom is real is to kill himself on purpose, for no other reason. Camus takes the logic seriously and then says no: using the absurd to justify dying is exactly the mistake the whole book argues against.",
      standard:"Camus reads Kirilov's reasoning as internally coherent and still fatally wrong in its practical conclusion. He calls it logical suicide — the mirror image of philosophical suicide: instead of leaping to faith, Kirilov leaps to death, but it is the same underlying move, ending the confrontation rather than living inside it.",
      academic:"The chapter's real argument is that \"there is no transcendent authority\" underdetermines \"therefore die\" exactly as much as it underdetermines \"therefore leap to faith\" — both are exits from the absurd, and revolt is presented as the only remaining non-exit. Kirilov's case is doing double duty: it is both a literary illustration and Camus's clearest demonstration that absurd premises alone never entail a particular practical conclusion, which is the chapter's answer to anyone who thinks the absurd licenses suicide by itself." },
    { n:"3.3", title:"Art that thinks without concluding",
      plain:"A properly absurd novel doesn't hand you a moral at the end. It shows you the situation fully and stops, on purpose, because concluding would be another kind of cheating.",
      standard:"Camus extends the ephemeral-creation idea from Part Two: no absurd work outlives its own conditions of meaning forever, and on this book's premises that's not a defect, it's simply consistent with everything already argued. The demand is for description without resolution — showing the contradiction rather than closing it.",
      academic:"This standard becomes the site's own test in the reception discussion of Camus's fiction: The Stranger's closing embrace of \"the benign indifference of the universe\" and The Plague's explicit closing moral (that plagues never really end, and vigilance is required) both read, on a plain reading, as conclusions rather than open descriptions — which is precisely what this chapter says an honest absurd work ought to refuse. The tension is treated at length in the objections below rather than smoothed over." }
  ],
  apps:[
    { t:"Outsider art and creation without posterity", where:"Art history",
      body:"Self-taught artists working with no market, training, or expectation of preservation — the art brut tradition championed by Jean Dubuffet, working in the same period as Camus — match this chapter's account closely: making without any guarantee of being kept.",
      v:["Strong match","Note the twist: once collected and priced, this work acquires exactly the posterity its makers never reasoned toward. The frame changed after the fact, not because the work did — which the artists themselves had no say in."] },
    { t:"Open source software as ephemeral creation", where:"Software",
      body:"Contributors building tools with no guarantee of adoption, credit, or permanence resemble Camus's absurd creator working without appeal to lasting recognition.",
      v:["Genuine extension","Maintainers who burn out chasing a legacy the work never promised them are arguably repeating Kirilov's exact error — needing the thing to matter permanently in order to justify having done it at all."] },
    { t:"Art made under real uncertainty about the future", where:"Contemporary practice",
      body:"Work produced under live doubt about whether there will be a stable audience, climate, or civilization to receive it is closer to Camus's own occupied-Paris situation than most contemporary cases get.",
      v:["Genuinely open","The book has comparatively little comfort to offer here beyond: make it anyway, fully, without needing the guarantee. Whether that is wisdom or evasion is a fair question to leave open."] }
  ],
  objs:[
    { t:"Camus can't actually stay this neutral about his own novels", where:"Literary-critical objection",
      body:"The Stranger ends with Meursault embracing the universe's benign indifference, and The Plague closes on an explicitly stated moral — both read as conclusions, not open-ended descriptions, which is exactly what this chapter says an honest absurd work should refuse to do." },
    { t:"Reading Kirilov as a straw man", where:"Literary-critical objection",
      body:"Dostoevsky's novel gives Kirilov far more psychological texture — grief, fanaticism, a specific and idiosyncratic theology of his own — than Camus's compressed philosophical use of him allows. Treating him purely as an illustration of a logical error flattens a character Dostoevsky clearly meant to be tragic rather than merely mistaken." }
  ],
  terms:["absurd_creation","kirilov","without_appeal"],
  prompt:"Think of something you've made that nobody will remember in twenty years — a meal, a fix, a piece of writing, a garden. Does that fact change whether it was worth doing while you did it?"
},
{
  id:"ch4", num:"Part Four", title:"The Myth of Sisyphus",
  standfirst:"The title essay is four pages, and almost the whole book's reputation rests on its final paragraph. Camus isn't especially interested in the labor. He's interested in the walk back down the mountain — the one part of the punishment where Sisyphus is left alone with his own mind.",
  codif:{
    caption:"Codification 4 — the boulder, and the walk back down",
    prompt:"The rock is at the top. Where, in this picture, is the actual punishment happening?",
    note:"Camus skips past the pushing almost entirely. The chapter he writes is about the few minutes afterward, when nothing is required and the outcome is already known.",
    svg:`<svg viewBox="0 0 200 200" role="img" aria-label="A boulder near the top of a mountain, with a small figure partway down the slope, a dashed line connecting them">
      <g fill="none" stroke="var(--ink)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 176L100 30l86 146z"/>
      </g>
      <g fill="none" stroke="var(--stamp)" stroke-width="2.1">
        <circle cx="94" cy="54" r="14"/>
      </g>
      <g fill="none" stroke="var(--violet)" stroke-width="2.1" stroke-linecap="round">
        <circle cx="126" cy="108" r="8"/>
        <path d="M126 116v20M116 148l10-12 10 12M118 128l-10 8M134 128l10 8"/>
      </g>
      <g stroke="var(--violet)" stroke-width="1.1" stroke-dasharray="3 5" fill="none">
        <path d="M94 68q10 20 32 40"/>
      </g>
    </svg>`
  },
  sections:[
    { n:"4.1", title:"The myth, and the part Camus actually cares about",
      plain:"The old story has Sisyphus tricking Death itself and getting punished for it: push a boulder up a mountain forever, watch it roll back down every time, start over. Camus skips past the pushing. He zooms in on the moment the rock has just rolled away and Sisyphus is walking back down to fetch it — a few minutes when nothing is required of him, and he already knows exactly what's coming next.",
      standard:"The ancient sources give Sisyphus several offenses — chaining Death, or tricking the underworld into letting him return to punish his own widow for a proper burial he had pre-arranged not to receive — and Camus gestures at more than one without settling the point, since the crime matters less to him than the punishment's structure. His interpretive focus lands entirely on the descent: the pause after the rock has rolled free and before the labor resumes.",
      academic:"This is a deliberate authorial selection among the myth's several ancient variants, and the selection is the argument, not a neutral retelling. By choosing to point the essay's attention at the descent rather than the ascent, Camus manufactures the one moment in the myth where consciousness operates without the distraction of the task — which is exactly the condition his whole preceding argument needs in order to say anything about Sisyphus's interior state at all." },
    { n:"4.2", title:"The lucidity that crowns the torture",
      plain:"Because Sisyphus is fully aware of his fate during that walk down, Camus says his awareness is both the worst part of the punishment and, somehow, also his victory: nothing more can be done to him once he already knows the whole shape of what's happening and isn't fooling himself about it.",
      standard:"The formulation draws directly on Part One's account of lucidity and revolt: if scorn and clear awareness are available to Sisyphus regardless of what the gods do to his body, then his consciousness becomes the one thing the punishment cannot touch — which converts the very awareness that makes the torment unbearable into the site of an unassailable freedom.",
      academic:"This is the payoff of the whole reasoning developed across Parts One through Three: if awareness itself is the one thing that can be neither granted nor withdrawn by external circumstance, consciousness becomes the locus of freedom independent of situation. The move is genuinely Stoic-adjacent — compare Epictetus's distinction between what is and isn't up to us, discussed on the canon page — though Camus does not credit that lineage directly anywhere in the essay." },
    { n:"4.3", title:"Must we imagine Sisyphus happy?",
      plain:"The last line says you have to picture Sisyphus as happy. Camus doesn't mean he's cheerful about his situation. He means the struggle itself, once you stop waiting for it to end or mean something else, is enough to fill a life — and that this is the only kind of happiness left once hope for anything more is gone.",
      standard:"\"Happy\" here has to be read narrowly. It is not contentment, and it is not resignation — Camus is explicit throughout that revolt is the opposite of surrender. The claim is that the struggle, held in full lucidity and without appeal to any outcome, is sufficient in itself, and that this sufficiency is what the word \"happy\" is doing the work of naming.",
      academic:"This is the single most misread sentence in twentieth-century philosophical writing, routinely lifted into straightforward self-help optimism at the cost of the narrow, technical claim Camus is actually making about consciousness, scorn, and the refusal of both suicides. Whether \"happy\" is doing real philosophical work here, or is simply the most quotable word available for a conclusion the preceding argument doesn't quite license, is taken up directly in the objection below and in Essay One." }
  ],
  apps:[
    { t:"Sisyphus in the gig economy", where:"Platform work",
      body:"Repetitive, structurally endless platform labor — warehouse picking, delivery routing, content-moderation queues — instantiates the myth's shape almost literally: task completed, counter reset, no cumulative victory available.",
      v:["Uncomfortably literal","Camus's Sisyphus chooses his relation to the task inside his own head. A warehouse picker's pace and attention are set by a scanner and a manager's targets — the freedom this chapter locates in consciousness may be exactly what the job is designed to remove."] },
    { t:"\"Good enough\" philosophies of repetitive work", where:"Skilled trades and care work",
      body:"Nurses, teachers and tradespeople who describe real meaning in the daily return of the same task — not despite the repetition but organized around it — echo Camus's chapter closely and mostly without having read it.",
      v:["Genuine convergence","This is the version of the chapter that actually travels: noticed independently by people with no interest in Camus, which is decent evidence the observation isn't only literary."] },
    { t:"Court-mandated and prison labor", where:"Incarceration",
      body:"Repetitive, unwaged, mandatory labor performed by incarcerated people, with no possibility of the work \"counting\" toward release or anything else, tests this chapter's claim under conditions Camus did not consider.",
      v:["Holds up, and it should trouble the reading","If the chapter's answer here is still \"imagine them happy,\" that is a very different claim to make about someone who did not choose the task and cannot leave it. The chapter's freedom premise may simply not be available in this case."] }
  ],
  objs:[
    { t:"The happiness claim is asserted, not argued", where:"Logical objection",
      body:"Three chapters establish that lucid consciousness of the absurd is possible and even dignified. The jump from \"he is lucid\" to \"we must imagine him happy\" is a further, unargued value claim — Camus could have stopped at aware, and nothing in the preceding reasoning forces the extra word." }
  ],
  terms:["lucidity","revolt","freedom_absurd"],
  prompt:"Think of the part of your week that most resembles the walk back down the mountain — the pause between finishing a task and starting it again, when nothing is required of you and no one is watching. What do you actually do with it?"
},
{
  id:"ch5", num:"Appendix", title:"Hope and the Absurd in the Work of Franz Kafka",
  standfirst:"Camus's own appendix, added after a passage on Kafka's Jewish ancestry was cut by wartime censors. Here he reads The Castle and The Trial as the purest fiction of the absurd — and then can't quite stop himself finding hope in them, which he flags as a problem in his own argument rather than hiding it.",
  codif:{
    caption:"Codification 5 — the road to a castle that never gets closer",
    prompt:"The gate is shut. Is the figure still walking toward it, or just walking?",
    note:"Kafka's K. never stops trying to reach the castle. Camus's whole appendix turns on whether that persistence is absurd defiance or a hope in disguise.",
    svg:`<svg viewBox="0 0 200 200" role="img" aria-label="A tiny figure on a road facing a distant castle on a hill, its gate closed">
      <g fill="none" stroke="var(--ink)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M120 90v-20h14v10h14v-10h14v20"/>
        <path d="M110 130h70v46h-70z"/>
        <path d="M138 176v-30h14v30"/>
      </g>
      <g fill="none" stroke="var(--violet)" stroke-width="2.1" stroke-linecap="round">
        <circle cx="40" cy="150" r="8"/>
        <path d="M40 158v18M32 186l8-10 8 10"/>
      </g>
      <g stroke="var(--stamp)" stroke-width="1.1" stroke-dasharray="3 5" fill="none">
        <path d="M50 168q40-10 60-40"/>
      </g>
    </svg>`
  },
  sections:[
    { n:"5.1", title:"Kafka's K., and the absurd search",
      plain:"Kafka's heroes — K. in The Castle, Josef K. in The Trial — chase something the system around them never quite delivers: permission, a verdict, an explanation. They act the whole time as if getting there is just a matter of trying hard enough. Camus reads the gap between how hard they search and how little the world answers as absurd logic turned directly into a novel.",
      standard:"For Camus, Kafka's real subject is not bureaucracy as social content but form performing the absurd directly: the relentless, hopeful search set against a world structurally incapable of resolving it. This is the purest case of the philosophy-and-fiction pairing developed in Part Three — a novel that shows the contradiction without needing to state it as a thesis.",
      academic:"The appendix positions Kafka as the limit case of absurd fiction precisely because the search itself, not any particular obstacle, is the content: K.'s persistence performs the absurd's structure (demand for meaning, met by structural non-answer) more completely than a novel that merely described a bureaucratic obstacle course would. This connects directly back to Part Three's standard for absurd art: describing the contradiction fully, without resolving it into a stated moral." },
    { n:"5.2", title:"Hope smuggled back in, and why Camus flags his own ambivalence",
      plain:"Camus admits something surprising here: Kafka's books, however bleak on the surface, keep gesturing at a grace that might still be coming — which is exactly the leap of faith the rest of the book argues against. He doesn't resolve the contradiction. He says the tension is simply there, and leaves it.",
      standard:"Camus explicitly hedges on whether Kafka is the absurd novelist par excellence or a novelist who ultimately escapes the absurd into a hidden theology — a version of Kierkegaard's leap, discussed in Part One, dressed in fiction rather than philosophy. Rather than force Kafka into his own frame, he reports the discomfort of not being able to decide.",
      academic:"This is arguably the most intellectually honest passage in the book: applying the philosophical-suicide diagnostic to a writer Camus clearly admires produces a result he does not want, and instead of discarding the diagnostic or forcing a reading that resolves the discomfort, he leaves the tension stated and unresolved on the page. Whether this counts as intellectual honesty or as a structural weakness in the diagnostic tool itself — since applied to a case that matters to its author, it stalls rather than delivering a verdict — is examined in the objection below." }
  ],
  apps:[
    { t:"Kafkaesque bureaucracy today", where:"Immigration and automated systems",
      body:"Visa and asylum processing, algorithmic content-moderation appeals, and automated benefits-denial systems reproduce Kafka's structure closely: a procedure with no visible decision-maker to argue with, and no clear point at which an appeal actually lands.",
      v:["Direct extension","The current version adds something Kafka's Josef K. didn't have to contend with: the process is often literally unstaffed at the point of contact, an algorithm rather than a distracted clerk — arguably a harder wall than Kafka imagined, since there is no one inside it to eventually tire or relent."] }
  ],
  objs:[
    { t:"The appendix undercuts the book's own method", where:"Structural objection",
      body:"If Camus's own reading of Kafka can't decide whether the work escapes into hope or stays absurd, that isn't a small loose end. It suggests the diagnostic tool built across Parts One through Three — identifying philosophical suicide in a text — is less determinate than those chapters imply, since applied to a case Camus actually cares about, it stalls rather than delivers a verdict." }
  ],
  terms:["philosuicide","leap"],
  prompt:"Think of a piece of art or a story you love that seems bleak on the surface but that you privately read as hopeful. Is the hope actually in the work, or is it something you're supplying because you'd rather it were there?"
}
];
