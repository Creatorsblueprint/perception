export interface Testimonial {
  id: string;
  quote: string;
  attribution: string;
  role: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  sector: string;
  challenge: string;
  outcome: string;
}

// Intentionally empty until verified, client-approved testimonials and anonymised case studies are supplied.
export const TESTIMONIALS: Testimonial[] = [];
export const CASE_STUDIES: CaseStudy[] = [];
