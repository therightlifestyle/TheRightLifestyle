import type { StatusKey } from './brand';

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
  imageKind: 'browser' | 'figure';
  note?: string;
}

/**
 * The three genuine reference entries.
 * Nothing here names a client, quotes a result or shows work that does not exist.
 */
export const projects: Project[] = [
  {
    id: 'trl-site',
    num: 'P.01',
    label: 'Live project',
    status: 'live',
    title: 'TRL — brand & website',
    summary:
      'The brand’s own public presence: identity system, complete page architecture and a hand-written static build.',
    objective:
      'Replace an older, single-offer site with a complete brand presence that explains four areas of work and gives every visitor one clear next step.',
    bullets: [
      'Positioning and copy across seventeen routes',
      'Identity system: wordmark, monogram, type, palette, usage rules',
      'Design system in modern CSS with design tokens — no UI framework',
      'Responsive layouts from 320px to large desktops',
      'Accessibility: keyboard navigation, focus states, contrast, reduced motion',
      'Static generation, automated checks and GitHub Pages deployment',
    ],
    facts: [
      ['Type', 'Brand + website, in-house'],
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
    label: 'Deliverable template',
    status: 'request',
    title: 'The Systems Map',
    summary:
      'One page that shows how work actually travels through a business — every step, every owner, every hand-off where something gets dropped.',
    objective:
      'Give a business owner a single, honest picture of their own operation, so decisions are made on the process that exists rather than the one people imagine.',
    bullets: [
      'The audit method and the document structure',
      'Tested against real business types in Pakistan — a shop, a clinic, an academy, an online seller',
      'One-page map plus written findings',
      'One possible deliverable when it fits an agreed scope; never included by default',
    ],
    facts: [
      ['Type', 'Example project deliverable'],
      ['Format', 'One-page map + written findings'],
      ['Available', 'Only when included in an agreed proposal'],
    ],
    image: '/images/art-systems.jpg',
    imageAlt: 'A systems map drafted on chart paper with annotation markers under directional light.',
    imageKind: 'figure',
  },
];

export const getProject = (id: string): Project | undefined => projects.find((p) => p.id === id);
