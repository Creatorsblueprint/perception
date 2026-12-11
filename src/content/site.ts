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
  // TODO: Replace placeholder Instagram and WhatsApp URLs with official handles/numbers
  social: {
    instagram: "https://instagram.com/perception.ae",
    instagramHandle: "@perception.ae",
    whatsapp: "https://wa.me/971000000000",
    whatsappDisplay: "+971 00 000 0000 (Placeholder)",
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
