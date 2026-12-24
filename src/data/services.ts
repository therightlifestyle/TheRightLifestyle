import type { StatusKey } from './brand';

export interface Deliverable {
  title: string;
  text: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface ServiceDetail {
  num: string;
  slug: string;
  area: string;
  title: string;
  titleAccent?: string;
  lead: string;
  status: StatusKey;
  startNote: string;
  problemTitle: string;
  problem: [string, string];
  solutionTitle: string;
  solution: [string, string];
  scope: string[];
  deliverables: Deliverable[];
  timeline: [string, string][];
  process: Step[];
  exampleTitle: string;
  example: [string, string];
  ctaTitle: string;
  ctaText: string;
  plate: string;
  plateAlt: string;
  figCaption: string;
}

/**
 * The four TRL service pillars:
 * 01 Business & Idea Development · 02 Digital Presence & Creative
 * 03 Content & Visibility        · 04 AI & Technology
 * Slugs /creative/ and /technology/ are preserved from the previous
 * structure; /services/content/ is new and /services/ventures/ redirects
 * to /services/ (see src/pages/services/ventures.astro).
 */
export const services: ServiceDetail[] = [
  {
    num: '01',
    slug: 'business',
    area: 'Business & Idea Development',
    title: 'Turn an idea into a plan you can act on.',
    lead: 'For individuals and entrepreneurs who know what they want to build but need the commercial side made concrete — the idea structured, the customer defined, the offer priced, and the first steps sequenced. No promise of revenue or success: a clear plan, honestly tested against reality.',
    status: 'request',
    startNote: 'Quoted per engagement after a first conversation. No charge for the initial fit check.',
    problemTitle: 'Ambition is not the missing piece. Structure is.',
    problem: [
      'Most people who ask for help with a business already have the energy and the idea. What they lack is a decision-making structure: a clear customer, a clear offer, a price that makes sense, opportunity research that says who already serves this need — and an order of operations for the next ninety days.',
      'Without it, every decision becomes a guess and every priority competes with the last one.',
    ],
    solutionTitle: 'A written plan you can act on this week.',
    solution: [
      'We work through the situation in conversation, then produce a short, plain-language plan: how the concept is structured, the customer, the offer, the price logic, the immediate next steps and the things to stop doing.',
      'It is deliberately short. A plan nobody re-reads is not a plan.',
    ],
    scope: [
      'Business idea development and concept structuring',
      'Opportunity research: who serves this need today, and what is missing?',
      'Positioning and target customer definition',
      'Offer and pricing structure',
      'Launch planning and a 90-day sequence of work',
      'Basic operating model: who does what, in what order — and where the process gets stuck',
    ],
    deliverables: [
      { title: 'Written plan', text: 'A short document covering the structured concept, positioning, offer, price logic and next steps.' },
      { title: 'Decision list', text: 'The open questions that need an answer before spending money.' },
      { title: 'Priority sequence', text: 'What to do first, second and later — with reasons.' },
      { title: 'Follow-up session', text: 'One call to work through objections or changes.' },
    ],
    timeline: [
      ['Timeline', 'Tailored to the agreed scope and stated in the proposal'],
      ['Delivery', 'Written plan plus a call'],
      ['Start', 'After the proposal is approved in writing'],
    ],
    process: [
      { title: 'Conversation', text: 'You describe the idea, the constraint and what has already been tried.' },
      { title: 'Fit check', text: 'We confirm whether business guidance is the right intervention — sometimes it is a website, sometimes it is nothing.' },
      { title: 'Scope and quote', text: 'You get a written scope, price and timeline before anything starts.' },
      { title: 'Work', text: 'Research, questions, modelling the options, drafting the plan.' },
      { title: 'Handover', text: 'The plan, the reasoning behind it, and a session to answer questions.' },
    ],
    exampleTitle: 'What this looks like in practice.',
    example: [
      'There is no client case study to show for this area yet. Rather than invent one, here is the shape of a typical engagement:',
      'A first-time founder selling handmade goods wants to know whether to open a shop, sell online, or both. The deliverable is not a shop — it is a decision: which channel, which price, what to prove first, and what to build only after the first ten sales. A structured version of this kind of thinking — idea, opportunity, strategy, execution plan — is shown as a labelled concept demonstration in the TRL Lab on the Work page.',
    ],
    ctaTitle: 'Bring the decision you are stuck on.',
    ctaText: 'A first conversation costs nothing. If business guidance is not what you need, we will point at what is.',
    plate: 'business',
    plateAlt: 'An editorial desk study: chart paper, a steel ruler and a midnight notebook under directional studio light.',
    figCaption: 'Business & Idea Development · pillar 01',
  },
  {
    num: '02',
    slug: 'creative',
    area: 'Digital Presence & Creative',
    title: 'A credible digital presence, designed as one system.',
    lead: 'Business websites, landing pages and website improvements — with the identity work underneath them: mark, type, colour and layout rules that hold up across a site, a profile and a printed sign. Websites available now; full identity projects by request.',
    status: 'live',
    startNote: 'Websites and landing pages: available now. Identity projects: by request, scoped case by case. Every project starts with a free conversation and a written proposal.',
    problemTitle: 'A good business with a forgettable surface loses work it never hears about.',
    problem: [
      'An out-of-date website nobody can update, inconsistent logos, five different fonts, photographs taken in bad light and a bio that says nothing specific. None of it is fatal, and all of it costs enquiries.',
      'People decide whether you look credible before they read a word.',
    ],
    solutionTitle: 'One visual system, applied consistently — starting with the site.',
    solution: [
      'We build fast, mobile-first, accessible websites and landing pages that load quickly on a phone and can be maintained without a framework. Identity work starts with the business, not the mood board: who the customer is, what should be believed, what must never appear. Then the mark, type, colour and layout rules are built as one system with clear usage.',
      'The output is as much a set of decisions as a set of files.',
    ],
    scope: [
      'Business website design and build, mobile-first, fast and accessible',
      'Landing pages for a launch, an offer or a campaign — one clear next step',
      'Website improvement and redesign of an existing site',
      'Naming support, logotype and supporting mark where relevant',
      'Type and colour system with contrast checked, plus layout and usage rules',
      'Digital brand presentation applied across site, social templates and print basics',
    ],
    deliverables: [
      { title: 'The live website or landing page', text: 'Built, tested, deployed and documented — or the identity files, in the formats you actually need, light and dark.' },
      { title: 'Usage guide', text: 'A short, practical document — not a 60-page brand book nobody opens.' },
      { title: 'Applied examples', text: 'How the system looks on a page, a profile and a printed item.' },
      { title: 'Handover pack', text: 'Access, files and source — transferred to you as described in the proposal.' },
    ],
    timeline: [
      ['Website work', 'Timeline agreed in the written proposal'],
      ['Identity project', 'Timing agreed in the written proposal'],
      ['Start', 'After the proposal is approved in writing'],
    ],
    process: [
      { title: 'Brief', text: 'What the business does, who it speaks to, and what is wrong with the current presence.' },
      { title: 'Direction', text: 'Two or three routes, presented with reasoning — not a mood board guessing game.' },
      { title: 'Refinement', text: 'One route developed properly, with feedback rounds agreed in scope.' },
      { title: 'Build & application', text: 'The system applied to the site and the things you actually use, tested on real devices.' },
      { title: 'Handover', text: 'Files, rules, access and a walkthrough.' },
    ],
    exampleTitle: 'The first case study is this brand.',
    example: [
      'This website is the reference build: a fast static site with a hand-written design system, no tracker, no cookie banner — and TRL’s own identity (wordmark, monogram, type system and midnight-and-chalk palette with an electric blue signature) designed in-house and applied across this site and the social profiles.',
      'Client identity and website work is accepted as described above. When a client project is complete and the client agrees, it will appear in the TRL Lab with a real description.',
    ],
    ctaTitle: 'Send the brief, even if it is rough.',
    ctaText: 'A paragraph about the business and what feels wrong — or the site you wish you had — is enough to start. We will tell you what a sensible scope looks like.',
    plate: 'creative',
    plateAlt: 'Printed cards, paper swatches and embossed stationery arranged on a chalk surface in raking light.',
    figCaption: 'Digital Presence & Creative · pillar 02',
  },
  {
    num: '03',
    slug: 'content',
    area: 'Content & Visibility',
    title: 'Content that makes the business visible — and useful.',
    lead: 'Content strategy, social media creative, campaign concepts and content systems for businesses that need a consistent presence without guessing what to post next. No promised followers, views, leads or sales — a plan, formats and a workflow your team can actually run.',
    status: 'request',
    startNote: 'Accepted by request, case by case. Campaign concepts are shown as labelled demonstrations first; ongoing production is scoped and priced in writing before it starts.',
    problemTitle: 'Visibility depends on whoever has time that day.',
    problem: [
      'Posts go out when someone remembers. The look changes every week, the message changes with the mood, and nobody knows what to say next — so the profile goes quiet exactly when the business needs enquiries.',
      'The problem is rarely effort. It is the absence of a system: who it is for, what to say, in what format, approved by whom.',
    ],
    solutionTitle: 'A content system, not a pile of posts.',
    solution: [
      'Work starts with audience, message and brand rules — then a small set of content pillars and formats that fit the business. Campaign ideas are developed as concepts first, so you can see direction and example creative before any production is agreed.',
      'Then the system underneath: a calendar, reusable templates and a simple approval flow, so posting no longer depends on one person’s spare moment.',
    ],
    scope: [
      'Content strategy: audience, messages, content pillars and formats',
      'Social media creative concepts and post design within the brand system',
      'Campaign concepts for a launch, offer or season — direction plus example assets',
      'Digital visibility planning: where the business should and should not be',
      'Brand presentation consistency across posts, profiles and the website',
      'Content calendar and production workflow: who drafts, approves and posts',
    ],
    deliverables: [
      { title: 'Content strategy', text: 'A short written plan: audience, messages, pillars, formats and cadence.' },
      { title: 'Campaign concept', text: 'Direction and example creative for a launch or offer — clearly labelled as a concept until produced.' },
      { title: 'Templates & formats', text: 'Reusable post formats built on your identity rules, so consistency does not depend on memory.' },
      { title: 'Calendar & workflow', text: 'Who does what, in what order, and how approvals happen.' },
    ],
    timeline: [
      ['Strategy & concepts', 'Timing agreed in the written proposal'],
      ['Ongoing production', 'Cadence and scope agreed in the written proposal'],
      ['Start', 'After the proposal is approved in writing'],
    ],
    process: [
      { title: 'Audience & message', text: 'Who needs to see this, and what should they believe or do next?' },
      { title: 'Content pillars', text: 'Three or four useful themes, mapped to real offers and questions.' },
      { title: 'Concepts', text: 'Example posts and campaign direction, presented for approval — labelled as concepts.' },
      { title: 'Production system', text: 'The calendar, templates and approval flow that keep it running.' },
      { title: 'Handover', text: 'The plan, templates and a walkthrough your team can run without us.' },
    ],
    exampleTitle: 'What this looks like in practice.',
    example: [
      'There is no client campaign to show yet, and no reach or sales results to quote — so none are quoted. Here is the shape of a typical engagement instead:',
      'A local business launching online gets a one-page strategy (audience, three content pillars, formats), a small set of labelled concept posts in its brand system, and a weekly calendar with an approval step. If it works, it is produced properly and only then described as real work anywhere.',
    ],
    ctaTitle: 'Start with what you would post this week.',
    ctaText: 'Bring your current page or profile, even if it is quiet. We will talk through what a sensible, honest scope looks like — no follower promises attached.',
    plate: 'ventures',
    plateAlt: 'A matte black product prototype on a concrete plinth, rimmed with a thin signal-lime light.',
    figCaption: 'Content & Visibility · pillar 03 · concept visual',
  },
  {
    num: '04',
    slug: 'technology',
    area: 'AI & Technology',
    title: 'AI assistants, automation and the systems behind the work.',
    lead: 'Practical AI and technology, applied where it earns its place: assistants that handle repeated customer questions with a human hand-off, WhatsApp and enquiry workflows that record instead of relying on memory, and integrations between the tools you already use.',
    status: 'live',
    startNote: 'Available now for scoped, testable work. Experimental capabilities are labelled honestly in the proposal — nothing is presented as connected or live until it is tested in your scope.',
    problemTitle: 'Enquiries arrive in four places and live in someone’s head.',
    problem: [
      'Enquiries arrive on WhatsApp, Instagram, a phone call and sometimes a message to a family member. Orders are written in a notebook. Follow-ups happen when someone remembers. The same questions get answered again and again, by hand.',
      'Each of those is small. Together they cap how much the business can grow.',
    ],
    solutionTitle: 'Small systems that remove routine work — with a human in control.',
    solution: [
      'An enquiry becomes a structured message that captures the right details, an order gets recorded, a confirmation and reminder send themselves, and an AI assistant answers the repeated questions — then hands over to a person for anything sensitive. The TRL Lab shows this shape as a labelled prototype before anyone promises an integration.',
      'Nothing is added because it is fashionable. Each piece has to remove work or prevent a loss, and every automated step keeps a human approval point where it matters.',
    ],
    scope: [
      'AI assistants for replies, summaries, drafting and routine customer questions — with human hand-off',
      'Customer communication workflows: WhatsApp enquiry capture, order and booking follow-up',
      'Business automation that records, confirms and reminds — without retyping',
      'Workflow integration between the tools you already use',
      'Systems & internal tools: records, reports and simple dashboards',
      'Practical technology consulting: what to build, what to buy, and what to skip',
    ],
    deliverables: [
      { title: 'Configured workflow or assistant', text: 'Set up, tested against realistic scenarios, with human approval points agreed.' },
      { title: 'Plain-language flow diagram', text: 'What happens to a message or order at each step, and who owns it.' },
      { title: 'Handover pack', text: 'Access, files, documentation and a walkthrough.' },
      { title: 'Support', text: 'Any support included is specified in the proposal.' },
    ],
    timeline: [
      ['Workflow / assistant work', 'Timeline agreed in the written proposal'],
      ['Integrations', 'Scoped after the current tools are understood'],
      ['Assessment', 'Only if included in an agreed scope'],
    ],
    process: [
      { title: 'Requirements discussion', text: 'Understand the goals, constraints and current situation.' },
      { title: 'Proposal', text: 'Written scope, deliverables, timeline, fixed price, payment schedule and exclusions.' },
      { title: 'Build', text: 'Design and configuration in visible steps, on a staging link or prototype.' },
      { title: 'Test', text: 'Realistic scenarios, hand-off points, devices, forms and speed — before anything is called live.' },
      { title: 'Delivery and handover', text: 'Completed work and handover as set out in the approved proposal.' },
    ],
    exampleTitle: 'Prototypes first, honestly labelled.',
    example: [
      'The TRL Lab shows two relevant demonstrations: an enquiry-to-order flow (how a WhatsApp message becomes a recorded order, a confirmation and a reminder) and an AI customer assistant prototype (a chat mockup, clearly marked as not connected to any live service). This site’s own enquiry form is a working miniature: it assembles your message and opens WhatsApp or email with the text ready.',
      'Both Lab entries are demonstrations, not client deployments, and they are labelled as such wherever they appear.',
    ],
    ctaTitle: 'Start with a free conversation.',
    ctaText: 'Tell us what you need. We will understand the requirements and prepare a tailored written proposal with the scope, deliverables, timeline, fixed price, payment schedule and exclusions before any work begins.',
    plate: 'technology',
    plateAlt: 'Brushed steel and dark glass meeting at precise angles, lit by a thin electric blue edge light.',
    figCaption: 'AI & Technology · pillar 04 · available now',
  },
];

export const getService = (slug: string): ServiceDetail | undefined =>
  services.find((s) => s.slug === slug);

/** Compact capability rows used on the homepage. */
export const capabilityRows: { title: string; desc: string; href: string; status: StatusKey }[] = [
  {
    title: 'Websites & digital presence',
    desc: 'A fast, honest site — or a landing page — that explains what you do and gives people one clear next step.',
    href: '/services/creative/',
    status: 'live',
  },
  {
    title: 'Automation & AI',
    desc: 'WhatsApp flows, enquiry routing and assistants that answer the questions you repeat all day, with a human hand-off.',
    href: '/services/technology/',
    status: 'live',
  },
  {
    title: 'Systems & internal tools',
    desc: 'Records, reports and integrations that replace the spreadsheet nobody trusts.',
    href: '/services/technology/',
    status: 'live',
  },
  {
    title: 'Brand identity',
    desc: 'Name, mark, type, colour and the rules that keep them consistent.',
    href: '/services/creative/',
    status: 'request',
  },
  {
    title: 'Content & visibility',
    desc: 'Content strategy, social creative and campaign concepts — with no promised followers, views or sales.',
    href: '/services/content/',
    status: 'request',
  },
  {
    title: 'Business & idea development',
    desc: 'Concept structuring, opportunity research, offers, pricing logic and a 90-day sequence you can act on.',
    href: '/services/business/',
    status: 'request',
  },
];
