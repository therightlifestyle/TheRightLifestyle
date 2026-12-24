/**
 * Verified business content — data-driven sections that publish ONLY
 * real, permitted material.
 *
 * Brand-led decision: TRL publishes no founder profile, photograph or
 * personal branding. Pricing is individually scoped (no packages) until
 * verified package prices/deliverables are approved by the owner.
 *
 * RULES:
 *  - Nothing here may be invented. Only publish material you can verify.
 *  - Empty/missing information hides the matching section on the live site.
 *  - Testimonials only with the person's permission.
 *
 * See CONTENT-GUIDE.md in the repository root for step-by-step instructions.
 */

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
