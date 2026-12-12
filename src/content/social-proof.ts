export interface Testimonial {
  id: string;
  quote: string;
  attribution: string;
  role: string;
}

export interface ClientProfile {
  id: string;
  index: string;
  name: string;
  role: string;
  image: string;
  objectPosition?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  sector: string;
  challenge: string;
  outcome: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "restoration-thank-you",
    quote:
      "Just wanted to say a big thank you to the entire Perception team for helping me rebuild my reputation. Your support throughout this process has made a real difference.",
    attribution: "Private client",
    role: "Reputation Restoration",
  },
  {
    id: "discreet-professional",
    quote:
      "Team, you did it! Thank you so much for being so discreet and highly professional. You got my reputation back.",
    attribution: "Private client",
    role: "Confidential Mandate",
  },
  {
    id: "rapid-response",
    quote:
      "Really appreciate how quickly you handled everything. The content was addressed almost immediately after it was posted.",
    attribution: "Private client",
    role: "Rapid Response",
  },
  {
    id: "digital-presence",
    quote:
      "Thank you so much for strengthening my online presence and bringing forward more credible, positive narratives.",
    attribution: "Private client",
    role: "Digital Reputation",
  },
];

export const CLIENTS: ClientProfile[] = [
  {
    id: "sachin-joshi",
    index: "01",
    name: "Sachin Joshi",
    role: "Indian actor and film producer",
    image: "/clients/sachin-joshi.jpg",
    objectPosition: "50% 15%",
  },
  {
    id: "sunil-shetty",
    index: "02",
    name: "Sunil Shetty",
    role: "Indian actor and film producer",
    image: "/clients/sunil-shetty.jpg",
    objectPosition: "50% 15%",
  },
  {
    id: "dr-anuraag-guglaani",
    index: "03",
    name: "Dr. Anuraag Guglaani",
    role: "Entrepreneur, investor and author",
    image: "/clients/anuraag-guglaani.png",
    objectPosition: "50% 10%",
  },
  {
    id: "vishal-tinani",
    index: "04",
    name: "Vishal Tinani",
    role: "Lawyer",
    image: "/clients/vishal-tinani.webp",
    objectPosition: "50% 12%",
  },
  {
    id: "ankur-mittal",
    index: "05",
    name: "Ankur Mittal",
    role: "Entrepreneur and venture capitalist",
    image: "/clients/ankur-mittal.jpg",
    objectPosition: "50% 15%",
  },
];

// Intentionally empty until verified, client-approved anonymised case studies are supplied.
export const CASE_STUDIES: CaseStudy[] = [];
