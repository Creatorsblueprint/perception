export const SITE = {
  name: "Perception",
  legalName: "Perception by CreatorsBlueprint",
  parentBrand: "CreatorsBlueprint",
  tagline: "Own Your Narrative.",
  subtitle: "Reputation Management & Strategic Communications",
  regionLine: "Dubai | Middle East | Global Reach",
  domain: "https://perception.ae",
  email: "info@perception.ae",
  location: "Dubai, United Arab Emirates",
  appointmentNote: "Private consultations by appointment.",
  // TODO: Replace placeholder LinkedIn URL with official company page
  social: {
    instagram: "https://instagram.com/perception.cbae?bqrl=OWU1Z2praWp4MjU1",
    instagramHandle: "@perception.cbae",
    linkedin: "https://www.linkedin.com/in/perception-uae-b88868455",
  },
  navLinks: [
    { label: "Services", href: "/services/" },
    { label: "Who We Support", href: "/who-we-support/" },
    { label: "Process", href: "/process/" },
    { label: "About", href: "/about/" },
  ],
  ctaLabel: "Request a Private Consultation",
  urgentLabel: "Urgent matter? Crisis Response",
  disclaimers: {
    contentRemoval:
      "Content removal is subject to legal grounds, platform policies and individual circumstances.",
    publications:
      "Publication opportunities are subject to editorial approval and applicable commercial arrangements.",
    audience:
      "Combined audience figures may include overlapping followers and do not represent guaranteed campaign reach.",
  },
} as const;
