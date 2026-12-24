/**
 * Brand, contact and offer settings — the single source of truth.
 * Public facts only. No personal identity details are stored or published.
 */

export const brand = {
  name: 'TRL',
  fullName: 'TRL — The Right Lifestyle',
  legalName: 'The Right Lifestyle',
  tagline: 'Ideas deserve execution.',
  positioning:
    'TRL is a creative and technology brand. We help people and businesses turn ideas into something real — through strategy, design, digital solutions and hands-on execution.',
  positioningShort:
    'A creative and technology brand bringing business thinking, digital presence and creative work, content and AI technology together to turn ideas into practical, working outcomes.',
  philosophy: 'Success means more when it creates opportunities for others.',
  descriptor: 'Independent creative & technology brand',
  base: 'Rawalpindi',
  region: 'Punjab',
  country: 'Pakistan',
  locationLabel: 'Rawalpindi, Pakistan',
  timezone: 'Pakistan Standard Time, UTC+5',
  languages: 'English',
} as const;

export const contact = {
  phoneDisplay: '+92 319 0091457',
  waNumber: '923190091457',
  email: 'officialtrlservice@gmail.com',
  hours: 'Every day, 10am–10pm PKT',
  hoursNote: 'Messages sent outside these hours are answered the next working morning.',
  instagram: 'https://www.instagram.com/the.right.lifestyle/',
  instagramHandle: '@the.right.lifestyle',
  tiktok: 'https://www.tiktok.com/@the.right.lifestyle',
  tiktokHandle: '@the.right.lifestyle',
} as const;

/* ── Shared enquiry messaging (no personal names) ─────────────────────── */

const WA_OPENING =
  'Assalam o Alaikum, I would like to start a free conversation about my project. ' +
  'I understand paid work is proposed in writing — with scope, deliverables, timeline, ' +
  'fixed price, payment schedule and exclusions — and starts only after I approve it. ' +
  'Here is what I have in mind: ';

const MAIL_SUBJECT = 'Start a free conversation with TRL';

const MAIL_BODY =
  'Hi TRL,\n\n' +
  'I would like to start a free conversation about a project. Before any paid work begins, ' +
  'I understand I will receive a written proposal stating the scope, deliverables, timeline, ' +
  'fixed price, payment schedule and exclusions.\n\n' +
  'Here is what I have in mind:\n';

export const links = {
  home: '/',
  services: '/services/',
  business: '/services/business/',
  creative: '/services/creative/',
  content: '/services/content/',
  technology: '/services/technology/',
  ventures: '/services/ventures/',
  work: '/work/',
  process: '/process/',
  pricing: '/pricing/',
  about: '/about/',
  whoWeHelp: '/who-we-help/',
  faq: '/faq/',
  contact: '/contact/',
  privacy: '/privacy/',
  terms: '/terms/',
} as const;

export const wa = (text: string = WA_OPENING): string =>
  `https://wa.me/${contact.waNumber}?text=${encodeURIComponent(text)}`;

export const mail = (body: string = MAIL_BODY, subject: string = MAIL_SUBJECT): string =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const waService = (area: string): string =>
  wa(
    'Hi TRL, I would like to discuss a service and start with a free initial conversation. ' +
      'Please help me understand the right scope and proposal for my needs. ' +
      `The area I am interested in is: ${area}. ` +
      'Here is what I have in mind: ',
  );

export const links_ = {
  whatsapp: wa(),
  email: mail(),
} as const;

/* ── Honest availability labels ───────────────────────────────────────── */

export type StatusKey = 'live' | 'request' | 'dev';

export const status: Record<StatusKey, { label: string; className: string }> = {
  live: { label: 'Available now', className: 'tag--live' },
  request: { label: 'By request', className: 'tag--request' },
  dev: { label: 'In development', className: 'tag--dev' },
};

/* ── Public pricing approach ──────────────────────────────────────────── */

export const pricingFacts = {
  freeDiscussion: 'The initial conversation is free and carries no obligation.',
  proposalPromise:
    'Before paid work begins, both sides agree in writing on the scope, deliverables, timeline, fixed project price, payment schedule and exclusions.',
  freeMeans:
    'Free means the conversation only — not free research, audits, design, development, implementation or completed deliverables.',
} as const;

/* ── Legal ────────────────────────────────────────────────────────────── */

export const legal = {
  updated: '18 December 2026',
} as const;
