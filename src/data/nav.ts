import { links, brand, contact } from './brand';

export interface NavLink {
  label: string;
  href: string;
  note?: string;
}

/** Desktop primary navigation: logo · services · how it works · work · about · contact. */
export const primaryNav: NavLink[] = [
  { label: 'Services', href: links.services },
  { label: 'How It Works', href: links.process },
  { label: 'Our Work', href: links.work },
  { label: 'About', href: links.about },
  { label: 'Contact', href: links.contact },
];

/** Full-screen explore overlay — complete site map with groupings. */
export const overlayNav = {
  explore: [
    { label: 'Services', href: links.services, note: 'Four areas of work' },
    { label: 'Our Work — TRL Lab', href: links.work, note: 'Live · concepts · prototype' },
    { label: 'How It Works', href: links.process, note: 'Discover to delivery' },
    { label: 'Pricing', href: links.pricing, note: 'Free conversation, written proposals' },
    { label: 'About TRL', href: links.about, note: 'The brand and its philosophy' },
    { label: 'Who we help', href: links.whoWeHelp, note: 'Situations we are useful in' },
    { label: 'Questions', href: links.faq, note: 'Straight answers' },
    { label: 'Contact', href: links.contact, note: 'Start a free conversation' },
  ] as NavLink[],
  services: [
    { label: 'Business & Idea Development', href: links.business },
    { label: 'Digital Presence & Creative', href: links.creative },
    { label: 'Content & Visibility', href: links.content },
    { label: 'AI & Technology', href: links.technology },
  ] as NavLink[],
};

/** Footer navigation — complete site index. */
export const footerNav = {
  work: [
    { label: 'Services', href: links.services },
    { label: 'Our Work', href: links.work },
    { label: 'How we work', href: links.process },
    { label: 'Pricing', href: links.pricing },
  ] as NavLink[],
  brand: [
    { label: 'About TRL', href: links.about },
    { label: 'Who we help', href: links.whoWeHelp },
    { label: 'Questions', href: links.faq },
    { label: 'Contact', href: links.contact },
  ] as NavLink[],
  areas: [
    { label: 'Business & Idea Development', href: links.business },
    { label: 'Digital Presence & Creative', href: links.creative },
    { label: 'Content & Visibility', href: links.content },
    { label: 'AI & Technology', href: links.technology },
  ] as NavLink[],
  legal: [
    { label: 'Privacy', href: links.privacy },
    { label: 'Terms', href: links.terms },
  ] as NavLink[],
};

export const footerContact = {
  email: contact.email,
  phoneDisplay: contact.phoneDisplay,
  hours: contact.hours,
  instagram: contact.instagram,
  instagramHandle: contact.instagramHandle,
  tiktok: contact.tiktok,
  tiktokHandle: contact.tiktokHandle,
  location: brand.locationLabel,
};
