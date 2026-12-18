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

export const services: ServiceDetail[] = [
  {
    num: '01',
    slug: 'business',
    area: 'Business',
    title: 'Business guidance, setup support and strategy.',
    lead: 'For people who know what they want to build but need the commercial side made concrete — what to offer, who to serve, how to charge, and what to fix first.',
    status: 'request',
    startNote: 'Quoted per engagement after a first conversation. No charge for the initial fit check.',
    problemTitle: 'Ambition is not the missing piece. Structure is.',
    problem: [
      'Most people who ask for help with a business already have the energy and the idea. What they lack is a decision-making structure: a clear customer, a clear offer, a price that makes sense, and an order of operations for the next ninety days.',
      'Without it, every decision becomes a guess and every priority competes with the last one.',
    ],
    solutionTitle: 'A written plan you can act on this week.',
    solution: [
      'We work through the situation in conversation, then produce a short, plain-language plan: the customer, the offer, the price logic, the immediate next steps and the things to stop doing.',
      'It is deliberately short. A plan nobody re-reads is not a plan.',
    ],
    scope: [
      'Positioning and target customer definition',
      'Offer and pricing structure',
      'Basic operating model: who does what, in what order',
      'Digital business development priorities',
      'A 90-day sequence of work',
      'Where relevant: supplier, tool and platform choices',
    ],
    deliverables: [
      { title: 'Written plan', text: 'A short document covering positioning, offer, price logic and next steps.' },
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
      'A first-time founder selling handmade goods wants to know whether to open a shop, sell online, or both. The deliverable is not a shop — it is a decision: which channel, which price, what to prove first, and what to build only after the first ten sales.',
    ],
    ctaTitle: 'Bring the decision you are stuck on.',
    ctaText: 'A first conversation costs nothing. If business guidance is not what you need, we will point at what is.',
    plate: 'business',
    plateAlt: 'An editorial desk study: chart paper, a steel ruler and a midnight notebook under directional studio light.',
    figCaption: 'Business · area 01',
  },
  {
    num: '02',
    slug: 'creative',
    area: 'Creative',
    title: 'Brand identity, design and digital presence.',
    lead: 'For businesses whose work is better than the way it currently looks — and who need an identity that holds up across a website, a profile and a printed sign.',
    status: 'request',
    startNote: 'Quoted per scope. A single-asset request is welcome; a full identity is a project.',
    problemTitle: 'A good business with a forgettable surface loses work it never hears about.',
    problem: [
      'Inconsistent logos, five different fonts, photographs taken in bad light and a bio that says nothing specific. None of it is fatal, and all of it costs enquiries.',
      'People decide whether you look credible before they read a word.',
    ],
    solutionTitle: 'One visual system, applied consistently.',
    solution: [
      'Identity work starts with the business, not the mood board: who the customer is, what should be believed, what must never appear. Then the mark, type, colour and layout rules are built as one system with clear usage.',
      'The output is as much a set of decisions as a set of files.',
    ],
    scope: [
      'Naming support where relevant',
      'Logotype and supporting mark',
      'Type and colour system with contrast checked',
      'Layout and usage rules',
      'Application: site, social templates, print basics',
      'Content and photography direction',
    ],
    deliverables: [
      { title: 'Identity files', text: 'The mark in the formats you actually need, light and dark.' },
      { title: 'Usage guide', text: 'A short, practical document — not a 60-page brand book nobody opens.' },
      { title: 'Applied examples', text: 'How it looks on a page, a profile and a printed item.' },
      { title: 'Source files and ownership', text: 'Transferred to you on final payment.' },
    ],
    timeline: [
      ['Identity project', 'Timing agreed in the written proposal'],
      ['Individual deliverables', 'Scope and timing agreed in the written proposal'],
      ['Start', 'After the proposal is approved in writing'],
    ],
    process: [
      { title: 'Brief', text: 'What the business does, who it speaks to and what is wrong with the current look.' },
      { title: 'Direction', text: 'Two or three routes, presented with reasoning — not a mood board guessing game.' },
      { title: 'Refinement', text: 'One route developed properly, with feedback rounds agreed in scope.' },
      { title: 'Application', text: 'The system applied to the things you actually use.' },
      { title: 'Handover', text: 'Files, rules and a walkthrough.' },
    ],
    exampleTitle: 'The first case study is this brand.',
    example: [
      'TRL’s own identity — the wordmark, the monogram, the type system and the midnight-and-chalk palette with an electric blue signature — was designed in-house and is applied across this site, the social profiles and the document templates.',
      'Client identity work is accepted by request. When the first is complete and the client agrees, it will appear on the work page with a real description.',
    ],
    ctaTitle: 'Send the brief, even if it is rough.',
    ctaText: 'A paragraph about the business and what feels wrong is enough to start. We will tell you what a sensible scope looks like.',
    plate: 'creative',
    plateAlt: 'Printed cards, paper swatches and embossed stationery arranged on a chalk surface in raking light.',
    figCaption: 'Creative · area 02',
  },
  {
    num: '03',
    slug: 'technology',
    area: 'Technology',
    title: 'Websites, automation, AI and the systems behind the work.',
    lead: 'The area TRL delivers most often: a site that explains the business, and the small systems that stop routine work from eating the week.',
    status: 'live',
    startNote: 'Start with a free discussion. Scope and payment schedule are agreed in the proposal.',
    problemTitle: 'The website is out of date and the operation runs on memory.',
    problem: [
      'Enquiries arrive on WhatsApp, Instagram, a phone call and sometimes a message to a family member. Orders are written in a notebook. Follow-ups happen when someone remembers. The website — if there is one — was built years ago and cannot be updated without a developer.',
      'Each of those is small. Together they cap how much the business can grow.',
    ],
    solutionTitle: 'A fast site, and the few systems that matter most.',
    solution: [
      'We build static, fast, accessible websites that load quickly on a phone and can be maintained without a framework. Then, where it earns its place, we add one or two automated flows: a WhatsApp enquiry that captures the right details, an order that gets recorded, a reminder that sends itself.',
      'Nothing is added because it is fashionable. Each piece has to remove work or prevent a loss.',
    ],
    scope: [
      'Website design and build, mobile-first, fast and accessible',
      'WhatsApp and enquiry flows with structured, pre-filled messages',
      'Order, booking and follow-up automation',
      'AI assistants for replies, summaries and drafting',
      'Internal tools: records, reports, simple dashboards',
      'Integrations between the tools you already use',
    ],
    deliverables: [
      { title: 'The live website', text: 'Built, tested, deployed and documented.' },
      { title: 'Automation flows', text: 'Configured, tested with real scenarios, with a plain-language diagram.' },
      { title: 'Handover pack', text: 'Access, files, source, and a walkthrough recording or call.' },
      { title: 'Support', text: 'Any support included is specified in the proposal.' },
    ],
    timeline: [
      ['Website work', 'Timeline agreed in the written proposal'],
      ['Automation work', 'Timeline agreed in the written proposal'],
      ['Assessment', 'Only if included in an agreed scope'],
    ],
    process: [
      { title: 'Requirements discussion', text: 'Understand the goals, constraints and current situation.' },
      { title: 'Proposal', text: 'Written scope, deliverables, timeline, fixed price, payment schedule and exclusions.' },
      { title: 'Build', text: 'Design and development in visible steps, on a staging link.' },
      { title: 'Test', text: 'Devices, keyboard, screen reader basics, links, forms, speed.' },
      { title: 'Delivery and handover', text: 'Completed work and handover as set out in the approved proposal.' },
    ],
    exampleTitle: 'The proof is this site, and a worked flow.',
    example: [
      'This website is the reference build: an Astro static site with a hand-written design system, no framework bundle, no tracker, no cookie banner, served from GitHub Pages. It is measured on the things that matter — weight, accessibility, keyboard use, mobile layout.',
      'The second example is a documented enquiry-to-order flow: what happens between a WhatsApp message and a confirmed order, written out step by step. It is a demonstration, not a client deployment, and it is labelled as one.',
    ],
    ctaTitle: 'Start with a free conversation.',
    ctaText: 'Tell us what you need. We will understand the requirements and prepare a tailored written proposal with the scope, deliverables, timeline, fixed price, payment schedule and exclusions before any work begins.',
    plate: 'technology',
    plateAlt: 'Brushed steel and dark glass meeting at precise angles, lit by a thin electric blue edge light.',
    figCaption: 'Technology · area 03 · available now',
  },
  {
    num: '04',
    slug: 'ventures',
    area: 'Ventures',
    title: 'Digital products, tools and platforms — in development.',
    lead: 'The long-term half of TRL: products that make the same clarity available to people who are not ready to hire anyone yet.',
    status: 'dev',
    startNote: 'Nothing on this page is for sale. No prices, no dates and no waiting list — only the direction.',
    problemTitle: 'A service business can only serve the people who can afford it.',
    problem: [
      'TRL starts with client work because that is where the real problems are — and because every project teaches something a product would have to know.',
      'The products come later, built from patterns that repeat: the same audit questions, the same enquiry flow, the same need for a clear page that says what a business does.',
    ],
    solutionTitle: 'Products built from repeated patterns, released when they are ready.',
    solution: [
      'Each venture starts as something TRL wished existed while delivering client work: a template that removes a week of setup, a tool that solves one problem properly, a guide written for businesses in Pakistan rather than Silicon Valley.',
      'They appear on this page when there is something real to show — not before.',
    ],
    scope: [
      'Reusable site and process templates for common business types',
      'Focused utilities: enquiry capture, order records, follow-up reminders',
      'Plain-language guides on getting online, pricing and automation',
      'Longer-horizon platforms, still at the sketching stage',
    ],
    deliverables: [
      { title: 'Templates & starter systems', text: 'A good starting point at a fraction of a custom build.' },
      { title: 'Small business tools', text: 'One problem, solved properly. No suite, no subscription maze.' },
      { title: 'Guides & knowledge', text: 'Plain-language material written for people in Pakistan.' },
      { title: 'Future platforms', text: 'Announced here when there is something real to show.' },
    ],
    timeline: [
      ['Status', 'In development — not offered for sale'],
      ['Pricing', 'None published, because nothing is for sale yet'],
      ['Updates', 'Announced on this page when a product is ready'],
    ],
    process: [
      { title: 'Pattern', text: 'The same need shows up across real client projects.' },
      { title: 'Prototype', text: 'A first version is built and used in real work.' },
      { title: 'Productise', text: 'The useful part is packaged so someone else can use it without us.' },
      { title: 'Release', text: 'It appears here — honestly labelled, priced and supported.' },
    ],
    exampleTitle: 'What is being built, described honestly.',
    example: [
      'Four directions are in development: templates and starter systems, small business tools, guides and knowledge, and future platforms.',
      'No launch dates are published because none have been committed to. If you want something from this direction as a custom build today, that is a conversation worth having — it may also become the reference for the product.',
    ],
    ctaTitle: 'Have an idea that belongs in this list?',
    ctaText: 'If you are building something adjacent — a tool, a platform, a venture — TRL is open to conversations about collaboration.',
    plate: 'ventures',
    plateAlt: 'A matte black product prototype on a concrete plinth, rimmed with a thin signal-lime light.',
    figCaption: 'Ventures · area 04 · concept visual, not a released product',
  },
];

export const getService = (slug: string): ServiceDetail | undefined =>
  services.find((s) => s.slug === slug);

/** Compact capability rows used on the homepage. */
export const capabilityRows: { title: string; desc: string; href: string; status: StatusKey }[] = [
  {
    title: 'Websites & digital presence',
    desc: 'A fast, honest site that explains what you do and gives people one clear next step.',
    href: '/services/technology/',
    status: 'live',
  },
  {
    title: 'Automation & AI',
    desc: 'WhatsApp flows, enquiry routing and assistants that answer the questions you repeat all day.',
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
    title: 'Content & creative direction',
    desc: 'Photography, copy and layout guidance so your presence matches your work.',
    href: '/services/creative/',
    status: 'request',
  },
  {
    title: 'Business guidance & setup',
    desc: 'Positioning, offers, pricing logic and a 90-day sequence you can act on.',
    href: '/services/business/',
    status: 'request',
  },
];
