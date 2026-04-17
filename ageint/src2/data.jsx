const SERVICES = [
  { n: "01", t: "AI Strategy & Advisory", body: "Board-level clarity on where AI earns its keep. We translate ambition into a sequenced, defensible roadmap.", detail: "Opportunity mapping. Competitive analysis. ROI modeling. Investment committee prep. Build-vs-buy. Vendor selection." },
  { n: "02", t: "AI Readiness & Audits", body: "A clear-eyed view of your data, talent, infrastructure and risk posture before you spend the first rupee.", detail: "Data estate audit. Model inventory. Talent & tooling gap analysis. Regulatory posture. 90-day readiness report." },
  { n: "03", t: "AI Agent Development", body: "Specialist agents that sit inside your workflows — researched, trained and measured like any hire.", detail: "Task decomposition. Tool integration. Evals & guardrails. Human-in-the-loop design. Production handover." },
  { n: "04", t: "Data Infrastructure & MLOps", body: "The quiet foundations that decide whether models scale: pipelines, feature stores, evaluation, observability.", detail: "Warehouse & lakehouse. Vector stores. CI/CD for models. Drift monitoring. SOC-2 ready pipelines." },
  { n: "05", t: "Generative AI for Marketing", body: "Editorial, lifecycle and brand systems that compound — trained on your voice, measured on revenue.", detail: "Brand voice training. Content operating system. Creative pipeline. Attribution. Always-on experimentation." },
  { n: "06", t: "AI Training & Workshops", body: "Two-day immersions and twelve-week programs that leave your team fluent, not just impressed.", detail: "Executive briefings. Engineering bootcamps. PM certification. Live labs. Cohort-based upskilling." },
  { n: "07", t: "Fractional Chief AI Officer", body: "An operator in the room for the 20% of decisions that matter. Two days a week. Your P&L is our P&L.", detail: "AI P&L ownership. Hiring. Vendor negotiation. Board reporting. Crisis response. Ethics oversight." },
  { n: "08", t: "Partnership & Reseller Programs", body: "White-labelled enablement for firms who want an AI practice without rebuilding one from scratch.", detail: "Solution templates. Sales enablement. Co-delivery. Rev-share. Joint GTM motions." },
  { n: "09", t: "Research & Prototyping", body: "A quiet skunkworks that ships working prototypes in six weeks — not a 40-page slide deck.", detail: "Frontier evaluation. Proof-of-concept builds. Pilot-to-production migration. Technical due diligence." },
  { n: "10", t: "Compliance & AI Governance", body: "The policies, evidence and controls that let legal sign off without slowing engineering down.", detail: "EU AI Act. DPDP. SOC-2. ISO 42001. Model cards. Incident response. Audit-ready documentation." },
];

const PARTNERS = [
  { n: "Gov. of India", k: "Public sector" },
  { n: "Palantir", k: "Infrastructure" },
  { n: "Google", k: "Platform" },
  { n: "Meta", k: "Research" },
  { n: "RSM", k: "Advisory" },
  { n: "J.P. Morgan", k: "Financial" },
  { n: "SoftBank", k: "Capital" },
  { n: "BlackRock", k: "Capital" },
  { n: "Lockheed Martin", k: "Defense" },
  { n: "Selected", k: "+ 14 more" },
];

const INDUSTRIES = [
  { t: "Public Sector", short: "Sovereign AI",
    body: "Sovereign-ready AI for ministries and regulators. On-prem, on-policy, on-time. Multi-lingual by default. Auditor-first documentation.",
    stats: [["9","Ministries served"],["2.1M","Citizens served"],["22","Languages live"]],
    tags: ["Sovereign LLM","Citizen services","Policy simulation","Multi-lingual RAG","Classified handling"],
    flagship: "National multi-lingual citizen assistant rolled out to three states.",
    glyph: "PS" },
  { t: "Startups Across Sectors", short: "0→1 partner",
    body: "A partner-led engagement model for founders where an in-house AI team would be premature. Equity optional.",
    stats: [["31","Portfolio builds"],["6 wks","Median to prod"],["12","Founding hires placed"]],
    tags: ["0→1 prototypes","Data foundations","Founding AI hire","Diligence support","Board coaching"],
    flagship: "Shipped a Series-A defensible product in six weeks with four founders in the room.",
    glyph: "ST" },
  { t: "Finance & Banking", short: "Regulated AI",
    body: "From risk-model modernization to compliant copilots for RMs and analysts. We work with banks, insurers and asset managers across three continents.",
    stats: [["18×","Forecast accuracy"],["41%","Analyst throughput"],["₹184cr","Cost reallocated"]],
    tags: ["Risk modelling","KYC/AML copilots","Research automation","Portfolio analytics","Regulatory reporting"],
    flagship: "Research copilot live across 2,400 RMs with full audit trail and SOC-2 Type II.",
    glyph: "FB" },
  { t: "Media & Entertainment", short: "Creative ops",
    body: "Creative tools, rights-safe pipelines, and audience intelligence for studios, publishers and streaming platforms.",
    stats: [["4×","Edit velocity"],["+38%","Engagement lift"],["12","Studios"]],
    tags: ["Rights-safe gen","Production pipelines","Audience modelling","Localisation","Creator tooling"],
    flagship: "Localised a streamer's back-catalogue into 14 languages without a single rights issue.",
    glyph: "ME" },
  { t: "Retail & E-commerce", short: "Revenue AI",
    body: "Personalisation, pricing and content engines that move the P&L — not demos that trend on LinkedIn.",
    stats: [["+23%","Median AOV"],["62%","Content cost"],["2.1×","Launch velocity"]],
    tags: ["Dynamic pricing","Search relevance","Product content","Lifecycle agents","Supply-chain planning"],
    flagship: "Dynamic pricing + lifecycle agents shifted AOV +23% in a single quarter.",
    glyph: "RE" },
  { t: "Education", short: "Scale learning",
    body: "Systems for institutions, edtech platforms and ministries — tutoring, assessment, faculty augmentation and admin at scale.",
    stats: [["120k","Students reached"],["54%","Admin time"],["7","Institutions"]],
    tags: ["Adaptive tutoring","Assessment","Faculty copilots","Admin automation","Research support"],
    flagship: "Adaptive tutoring now serves 120,000 students across a two-state pilot.",
    glyph: "ED" },
];

const METHOD = [
  { n: "Phase 01", t: "Diagnose", p: "Two to three weeks on the ground. We speak to every layer of your org and produce a plain-English map of where AI earns first.", foot: ["2–3 weeks","Heatmap · Risk register"] },
  { n: "Phase 02", t: "Design", p: "Architecture, target operating model, commercial shape and the business case that wins the room. Nothing speculative.", foot: ["3–4 weeks","Blueprint · TCO model"] },
  { n: "Phase 03", t: "Deliver", p: "Ship working systems. Paired delivery with your teams; working software in sprint two; in production by week ten.", foot: ["8–14 weeks","Production release"] },
  { n: "Phase 04", t: "Defend", p: "We stay on as the operator of record — evals, observability, cost controls, governance. Your board stops asking nervous questions.", foot: ["Ongoing","Quarterly review"] },
];

const STATS = [
  { v: "9", e: "yr", l: "Operating across public and private sectors" },
  { v: "42", l: "Active engagements across six industries" },
  { v: "6.4×", l: "Median first-year ROI on our programmes" },
  { v: "₹184cr", l: "Operating cost reallocated for clients in 2025" },
];

const CASES = [
  { logo: "Northvale Private Bank", tag: "Financial", quote: "Ageint gave us the only AI strategy that survived first contact with our risk committee. Twelve weeks in we had the first revenue line.", name: "Marcus Vale", title: "Head of Digital, Northvale", metrics: [["14×","Research throughput"],["−43%","Ops cost"],["11 wks","To compliance sign-off"],["2,400","Processes automated"]] },
  { logo: "Halcyon Health Systems", tag: "Healthcare", quote: "They sat with our providers for ten days before writing a line of code. That discipline is why anything works here at all.", name: "Dr. Ethan Osei", title: "CMO, Halcyon", metrics: [["62%","Prior-auth time"],["92%","Intake triage"],["+18","NPS"],["80","Agents deployed"]] },
  { logo: "Ministry of Urban Affairs", tag: "Public sector", quote: "Sovereign-grade from day one. The documentation they produced for our auditor was cleaner than anything we had internally.", name: "Anjali Deshpande", title: "Joint Secretary", metrics: [["3","States live"],["2.1M","Citizens served"],["22","Languages"],["100%","Audit coverage"]] },
  { logo: "Vexa Commerce", tag: "Retail", quote: "The engagement-model configurator alone paid for the retainer. They run our AI org at a fraction of what we&rsquo;d spend building it.", name: "Ana Castillo", title: "VP Engineering", metrics: [["+23%","Median AOV"],["2.1×","Launch velocity"],["−68%","Content cost"],["24/7","Lifecycle ops"]] },
];

const INSIGHTS = [
  { kind: "Whitepaper", t: "A plain-English guide to the EU AI Act for mid-market CEOs", body: "What changed in April 2026, what your board needs to sign, and the three practices that survive any regulator.", date: "Apr 2026", read: "22 min" },
  { kind: "Essay", t: "The only AI org chart that has worked, twice", body: "Against AI &lsquo;centres of excellence&rsquo;. A flatter, revenue-attached shape we&rsquo;ve now tested in two Fortune 500s.", date: "Mar 2026", read: "14 min" },
  { kind: "Field report", t: "What actually happened when we deployed agents inside a regulated bank", body: "An unsparing retrospective — including the three things we got wrong and the one policy change that rescued the programme.", date: "Mar 2026", read: "18 min" },
  { kind: "Playbook", t: "An AI readiness audit you can run in ten days", body: "The exact template we use on day one of every engagement. Free to copy. Hard to execute.", date: "Feb 2026", read: "10 min" },
  { kind: "Essay", t: "On the difference between automation and judgement", body: "Why most AI programmes stall at 30% of forecast value — and the cultural move that unlocks the rest.", date: "Feb 2026", read: "8 min" },
  { kind: "Briefing", t: "Sovereign AI: what mid-sized nations get right", body: "Patterns from the three national programmes we&rsquo;ve supported, and the architecture choices that compound.", date: "Jan 2026", read: "16 min" },
];

const ENGAGEMENTS = [
  { n: "E/01", t: "Advisory", l: "Retainer · partners-only", tag: "Partner",
    body: "A senior partner on call for the twenty percent of decisions that matter. Ten to fifteen hours a month, on call for any.",
    includes: ["Partner on your exec chain","Board & committee attendance","Vendor and hiring review","Quarterly strategy refresh","Unlimited asynchronous questions","Access to our research desk"],
    baseRate: 1800, rateUnit: "/hr",
  },
  { n: "E/02", t: "Project", l: "Fixed scope · milestoned", tag: "Fixed",
    body: "Defined outcome, defined price. Typically six to fourteen weeks. Payment tied to delivery against signed milestones.",
    includes: ["Senior engagement lead","Paired delivery with your team","Weekly written updates","Fixed price, fixed scope","Full IP transfer on close","90-day warranty on delivery"],
    baseRate: 140000, rateUnit: "/project",
  },
  { n: "E/03", t: "Retainer", l: "Embedded · continuous", tag: "Embedded",
    body: "An embedded cell inside your org — one partner, two engineers, a designer — continuous delivery against a shared roadmap.",
    includes: ["Four-person embedded cell","Continuous roadmap ownership","Shared OKRs with your team","Monthly executive review","On-call incident response","Access to our full bench"],
    baseRate: 380000, rateUnit: "/mo",
  },
];

const TEAM = [
  { name: "Imani Okonkwo", role: "Founding Partner", mark: "IO", tag: "N01", bg: "Fifteen years across DeepMind, McKinsey Digital and a sovereign wealth programme." },
  { name: "Dario Pellegrini", role: "Partner, Engineering", mark: "DP", tag: "N02", bg: "Former engineering lead at Anthropic. Previously Palantir. Built the harness that runs our bench." },
  { name: "Sooyeon Park", role: "Partner, Deployments", mark: "SP", tag: "N03", bg: "Led AI transformation at two G7 finance ministries. Before that, BCG's Seoul office." },
  { name: "Rafael Ibarra", role: "Chief Scientist", mark: "RI", tag: "N04", bg: "Ex-Meta FAIR, CMU faculty. Edits our monthly briefings; answers every email." },
];

const FAQ = [
  { q: "How is Ageint different from the big consultancies?", a: "Smaller, senior, slower to say yes. Every engagement is led by a partner; we only take work where we can state the outcome in a single sentence. We also build, we do not only advise — and we stay on for operations after launch." },
  { q: "Do you work only with enterprises?", a: "No. Roughly a third of our engagements are with funded startups where an in-house AI team would be premature. We also run a small, selective programme with two governments. What we avoid is one-off workshops." },
  { q: "Where does the work happen?", a: "In your cloud, your region, your keys. Our delivery team is based in Bangalore. Partners travel; we will be in your office for any engagement that needs it." },
  { q: "How fast can we start?", a: "Diagnose engagements start within ten working days. Project and retainer work starts within thirty. Regulated industries add four to six weeks for review." },
  { q: "What about IP?", a: "Full IP transfer on close for project work. For retainers, a standing joint ownership with buy-out. For advisory, no IP moves at all — we are there to think with you." },
  { q: "Can we see a sample deliverable before signing?", a: "Yes. Ask for the readiness audit template or the compliance briefing; both are representative of the tone and depth of our work." },
];

window.AGEINT = { SERVICES, PARTNERS, INDUSTRIES, METHOD, STATS, CASES, INSIGHTS, ENGAGEMENTS, TEAM, FAQ };
