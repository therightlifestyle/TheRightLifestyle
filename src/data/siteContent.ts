/**
 * Verified business content — the single place to add real founder details,
 * starting-from prices and client testimonials.
 *
 * RULES (enforced by scripts/validate.mjs placeholder scan):
 *  - Nothing here may be invented. Only publish material you can verify.
 *  - Empty/missing information hides the matching section on the live site.
 *    There are no placeholder names, quotes or prices on published pages.
 *  - Testimonials only with the person's permission.
 *
 * See CONTENT-GUIDE.md in the repository root for step-by-step instructions.
 */

/* ── Founder (About page + Person structured data) ─────────────────────── */

export interface FounderInfo {
  /** Full name as it should be published. Leave unset to hide the section. */
  name?: string;
  /** e.g. "Founder, TRL". */
  role?: string;
  /** One paragraph per entry. */
  bio?: string[];
  /**
   * Optional portrait, relative to the site base, e.g. '/images/founder.jpg'.
   * Add the image file to public/images/ first, then set this path.
   */
  photo?: string;
  /** Descriptive alt text for the portrait. */
  photoAlt?: string;
}

export const founder: FounderInfo = {
  // Intentionally empty until verified founder material is provided.
  // Example (do not publish until real):
  // name: 'Your Full Name',
  // role: 'Founder, TRL',
  // bio: ['A short, true paragraph about why TRL exists.'],
  // photo: '/images/founder.jpg',
  // photoAlt: 'Portrait of Your Full Name',
};

export const hasFounder = Boolean(founder.name);

/* ── Starting-from prices (Pricing page) ───────────────────────────────── */

export interface PriceGuideItem {
  area: string;
  title: string;
  description: string;
  /**
   * Verified starting-from price exactly as it should be published,
   * e.g. 'PKR 45,000'. Leave unset while unverified — items without a
   * price, and the whole section while none have one, stay hidden.
   * Every project is still quoted individually in a written proposal.
   */
  startingFrom?: string;
  note?: string;
  href: string;
}

export const priceGuide: PriceGuideItem[] = [
  {
    area: 'Technology',
    title: 'Websites & digital presence',
    description: 'A fast, honest site that explains the business and gives people one clear next step.',
    href: '/services/technology/',
  },
  {
    area: 'Technology',
    title: 'Automation & AI',
    description: 'WhatsApp flows, enquiry routing and assistants for the questions you repeat all day.',
    href: '/services/technology/',
  },
  {
    area: 'Creative',
    title: 'Brand identity',
    description: 'Name, mark, type, colour and the rules that keep them consistent.',
    href: '/services/creative/',
  },
  {
    area: 'Business',
    title: 'Business guidance & setup',
    description: 'Positioning, offers, pricing logic and a 90-day sequence you can act on.',
    href: '/services/business/',
  },
];

export const visiblePriceGuide = priceGuide.filter((item) => Boolean(item.startingFrom));
export const hasPriceGuide = visiblePriceGuide.length > 0;

/* ── Client testimonials (Work page) ───────────────────────────────────── */

export interface Testimonial {
  /** The exact words the person agreed to publish. */
  quote: string;
  /** Person's name, exactly as agreed. */
  name: string;
  /** e.g. "Owner, Example Shop — Rawalpindi". Never invented. */
  role?: string;
}

export const testimonials: Testimonial[] = [
  // Intentionally empty until a real, permitted testimonial exists.
  // Example shape (do not publish until real and approved):
  // {
  //   quote: 'The exact quote, with permission to publish it.',
  //   name: 'Client Name',
  //   role: 'Business type — City',
  // },
];

export const hasTestimonials = testimonials.length > 0;
