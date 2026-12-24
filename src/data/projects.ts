import type { StatusKey } from './brand';

export interface DemoChatMessage {
  speaker: 'visitor' | 'assistant';
  text: string;
}

export interface Project {
  id: string;
  num: string;
  label: string;
  status: StatusKey;
  title: string;
  summary: string;
  objective: string;
  bullets?: string[];
  facts: [string, string][];
  image: string;
  imageAlt: string;
  imageKind: 'browser' | 'figure' | 'chat';
  /** Fixed sample conversation for the AI assistant prototype (chat kind). */
  demoChat?: DemoChatMessage[];
  note?: string;
}

/**
 * TRL Lab entries — one live reference build, concept demonstrations and
 * one clearly-labelled prototype. Nothing here names a client, quotes a
 * result or shows work that does not exist.
 */
export const projects: Project[] = [
  {
    id: 'trl-site',
    num: 'P.01',
    label: 'Live project',
    status: 'live',
    title: 'TRL — brand & website',
    summary:
      'The brand’s own public presence: identity system, complete page architecture and a hand-written static build. This site is the reference for the Digital Presence & Creative pillar.',
    objective:
      'Replace an older, single-offer site with a complete brand presence that explains the service pillars and gives every visitor one clear next step.',
    bullets: [
      'Positioning and copy across the full page architecture',
      'Identity system: wordmark, monogram, type, palette, usage rules',
      'Design system in modern CSS with design tokens — no UI framework',
      'Responsive layouts from 320px to large desktops',
      'Accessibility: keyboard navigation, focus states, contrast, reduced motion',
      'Static generation, automated checks and GitHub Pages deployment',
    ],
    facts: [
      ['Type', 'Brand + website, in-house reference build'],
      ['Stack', 'Astro · TypeScript · CSS design tokens · vanilla JS'],
      ['Status', 'Live on GitHub Pages'],
    ],
    image: '/images/work-site.png',
    imageAlt: 'The TRL services page of this website shown inside a browser window.',
    imageKind: 'browser',
  },
  {
    id: 'enquiry-flow',
    num: 'P.02',
    label: 'Concept demonstration',
    status: 'dev',
    title: 'Enquiry-to-order flow',
    summary:
      'How a WhatsApp message becomes a recorded order, a confirmation and a reminder — without anyone retyping it.',
    objective:
      'Show what happens to a customer message after it arrives, and how a small business stops losing requests between WhatsApp, Instagram and memory.',
    bullets: [
      'A structured opening message that captures the right details',
      'A short qualifying exchange, scripted and human-approved',
      'One record with the fields that matter, not a screenshot folder',
      'A confirmation to the customer and a single reminder if it goes quiet',
      'A human hand-off for anything sensitive',
    ],
    facts: [
      ['Type', 'Concept demonstration'],
      ['Contains', 'No customer data'],
      ['Status', 'Not sold as a live system'],
    ],
    image: '/images/art-flow.jpg',
    imageAlt: 'Glowing blue nodes and thin lines forming a branching automation workflow on a midnight background.',
    imageKind: 'figure',
    note: 'This is a demonstration, not a client deployment.',
  },
  {
    id: 'systems-map',
    num: 'P.03',
    label: 'Concept demonstration',
    status: 'dev',
    title: 'Business concept & Systems Map',
    summary:
      'A structured business development concept: one page that shows how work actually travels through a business — every step, every owner, every hand-off where something gets dropped.',
    objective:
      'Give a business owner a single, honest picture of their own operation, so decisions are made on the process that exists rather than the one people imagine.',
    bullets: [
      'The audit method and the document structure',
      'Tested against real business types in Pakistan — a shop, a clinic, an academy, an online seller',
      'One-page map plus written findings: idea, opportunity, strategy, execution sequence',
      'One possible deliverable when it fits an agreed scope; never included by default',
    ],
    facts: [
      ['Type', 'Concept demonstration / example deliverable'],
      ['Format', 'One-page map + written findings'],
      ['Status', 'Available only when included in an agreed proposal'],
    ],
    image: '/images/art-systems.jpg',
    imageAlt: 'A systems map drafted on chart paper with annotation markers under directional light.',
    imageKind: 'figure',
    note: 'This is a demonstration structure, not a client case study.',
  },
  {
    id: 'ai-assistant',
    num: 'P.04',
    label: 'Prototype demo',
    status: 'dev',
    title: 'AI customer assistant — prototype',
    summary:
      'A chat-style mockup of how an AI assistant could answer a common question, take the next detail, and hand over to a human. Fixed sample text — not a connected service.',
    objective:
      'Show the shape of a customer conversation before any integration is promised: question, helpful reply, one qualifying detail at a time, then a human hand-off.',
    bullets: [
      'A realistic first question, answered briefly and in brand voice',
      'One follow-up at a time — time, guests, contact — never an interrogation',
      'Appointment shown as a request for the team to confirm, never as a confirmed booking',
      'Human hand-off for anything sensitive or uncertain',
      'No data is sent, stored or connected in this demonstration',
    ],
    facts: [
      ['Type', 'Prototype — illustrative example'],
      ['Contains', 'Fixed sample text only — no customer data'],
      ['Status', 'Not connected. Not a live service.'],
    ],
    image: '',
    imageAlt: 'Prototype chat mockup showing a sample visitor question, assistant replies, and a human hand-off note.',
    imageKind: 'chat',
    demoChat: [
      { speaker: 'visitor', text: 'Assalam o Alaikum, is a table for four available tomorrow evening?' },
      { speaker: 'assistant', text: 'Hello — I can help check that. Would tomorrow at 7pm work for four guests?' },
      { speaker: 'visitor', text: '7pm works for us.' },
      {
        speaker: 'assistant',
        text: 'Thank you. I’ve noted it as a booking request and passed it to the team to confirm — they’ll reply here shortly.',
      },
    ],
    note: 'Prototype — illustrative example. This mockup is not connected to any live AI, calendar or inbox, and it does not make or confirm bookings.',
  },
];

export const getProject = (id: string): Project | undefined => projects.find((p) => p.id === id);
