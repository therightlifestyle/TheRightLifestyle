import type { Step } from './services';

/** The complete client journey — first message to handover. */
export const journey: Step[] = [
  {
    title: 'Initial conversation',
    text: 'You send one message — WhatsApp, email or the enquiry form. We reply and set up a short conversation. Free, no consultation charge, no obligation.',
  },
  {
    title: 'Understanding requirements',
    text: 'We discuss the business, the constraint, the deadline and what a useful outcome looks like. Questions are asked until the situation is clear — to both sides.',
  },
  {
    title: 'Defining the project',
    text: 'The right intervention is defined: what is being built, what is explicitly not being built, and what we need from you to build it.',
  },
  {
    title: 'Written proposal',
    text: 'A tailored proposal arrives in writing: scope, deliverables, timeline, fixed project price, payment schedule, exclusions and any known third-party costs.',
  },
  {
    title: 'Scope, price and timeline agreement',
    text: 'You review everything. Questions are answered, adjustments are made, and nothing is assumed. This is the decision point.',
  },
  {
    title: 'Approval',
    text: 'Both sides approve the proposal in writing. Only now does work begin — and only the work inside the agreed scope.',
  },
  {
    title: 'Execution and testing',
    text: 'The work is built in visible stages with agreed checkpoints. Testing covers devices, keyboard use, links, forms and speed before anything is called finished.',
  },
  {
    title: 'Delivery and handover',
    text: 'Completed work is delivered with files, access, documentation and a walkthrough, following the approval steps in the proposal.',
  },
  {
    title: 'Agreed post-delivery support',
    text: 'Whatever support the proposal includes is honoured. New requests outside scope are quoted separately before any work starts.',
  },
];

/** Four-stage approach for the homepage: Discover → Plan → Create → Deliver. */
export const approachStages: { title: string; text: string }[] = [
  { title: 'Discover', text: 'We understand the idea, the audience and the constraints — and say honestly if there is no fit.' },
  { title: 'Plan', text: 'Scope, deliverables, timeline and fixed price agreed in writing before work begins.' },
  { title: 'Create', text: 'The work is built in visible stages — design, content and systems tested as they appear.' },
  { title: 'Deliver', text: 'Handover with files, access and a walkthrough, plus any support agreed in the proposal.' },
];

/** Condensed six-step engagement sequence for the homepage. */
export const journeyShort: { title: string; text: string }[] = [
  { title: 'Conversation', text: 'A free first discussion about the situation.' },
  { title: 'Requirements', text: 'The problem, constraints and outcome defined.' },
  { title: 'Proposal', text: 'Scope, fixed price, timeline and exclusions in writing.' },
  { title: 'Approval', text: 'You approve; only then does work begin.' },
  { title: 'Execution', text: 'Built in visible stages, tested properly.' },
  { title: 'Handover', text: 'Files, access, docs and a walkthrough.' },
];

/** Working principles — trust, quality, responsibility. */
export const principles: { num: string; title: string; text: string; href: string; foot: string }[] = [
  {
    num: '01',
    title: 'Understand first',
    text: 'We map how the work actually happens before proposing what to build.',
    href: '/process/',
    foot: 'The process',
  },
  {
    num: '02',
    title: 'Build the smallest useful thing',
    text: 'A reliable flow beats an ambitious system nobody maintains.',
    href: '/services/technology/',
    foot: 'Technology',
  },
  {
    num: '03',
    title: 'Handover, not dependency',
    text: 'Written notes, plain tools, and no need for us to keep it running.',
    href: '/process/',
    foot: 'The process',
  },
  {
    num: '04',
    title: 'Say what is true',
    text: 'If something is not built, not tested or not ready, the site says so.',
    href: '/about/',
    foot: 'About TRL',
  },
];

/** Who TRL helps — practical situations, honestly framed. */
export const audiences: { title: string; text: string; href: string }[] = [
  {
    title: 'Individuals with an idea',
    text: 'You have a direction but no plan, no brand and no site — and you need a first version that looks credible.',
    href: '/services/business/',
  },
  {
    title: 'New entrepreneurs',
    text: 'You are launching and need the fundamentals: positioning, identity, a landing page, an enquiry flow.',
    href: '/services/business/',
  },
  {
    title: 'Local businesses',
    text: 'Shops, clinics, restaurants and services that take bookings on WhatsApp and lose track of them.',
    href: '/services/technology/',
  },
  {
    title: 'Online businesses',
    text: 'Sellers and creators whose enquiries arrive in four different places and live in someone’s head.',
    href: '/services/technology/',
  },
  {
    title: 'Creators and studios',
    text: 'You need a portfolio that shows the work properly and a way for people to enquire without a phone call.',
    href: '/services/content/',
  },
  {
    title: 'Small teams',
    text: 'You have people, but the process lives in one person’s memory. It needs writing down and light automation.',
    href: '/services/technology/',
  },
  {
    title: 'Established owners',
    text: 'The business works, but the website, the follow-up or the operations have quietly fallen behind.',
    href: '/services/business/',
  },
  {
    title: 'Professionals',
    text: 'Doctors, consultants, teachers and specialists who need a credible presence and a simple booking path.',
    href: '/services/creative/',
  },
  {
    title: 'Future partners',
    text: 'You are building something adjacent — a platform, a product, a venture — and want to compare notes.',
    href: '/contact/',
  },
];
