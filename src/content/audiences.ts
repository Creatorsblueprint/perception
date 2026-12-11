export interface AudienceProfile {
  id: string;
  index: string;
  title: string;
  summary: string;
  focusAreas: string[];
  recommendedServices: string[];
}

export const AUDIENCES: AudienceProfile[] = [
  {
    id: "entrepreneurs-founders",
    index: "01",
    title: "Entrepreneurs & Founders",
    summary:
      "Strengthening business credibility and professional positioning.",
    focusAreas: [
      "Establish a cohesive founder narrative as you enter a new chapter.",
      "Showcase current business ventures and genuine achievements.",
      "Strengthen search visibility and credible industry media presence.",
    ],
    recommendedServices: [
      "public-image",
      "digital-reputation",
      "media-communications",
    ],
  },
  {
    id: "actors-celebrities",
    index: "02",
    title: "Actors & Celebrities",
    summary:
      "Managing public image, media presence and professional visibility.",
    focusAreas: [
      "Coordinate interviews, editorial features, and creator partnerships.",
      "Address misleading coverage or fraudulent impersonation swiftly.",
      "Maintain strict privacy boundaries around personal life and milestones.",
    ],
    recommendedServices: [
      "media-communications",
      "crisis-management",
      "protection-restoration",
    ],
  },
  {
    id: "hnw-uhnw",
    index: "03",
    title: "High Net Worth & Ultra High Net Worth Individuals",
    summary: "Private reputation protection and confidential advisory.",
    focusAreas: [
      "Audit digital footprints and identify emerging vulnerabilities discreetly.",
      "Establish continuous confidential monitoring and NDA-backed advisory.",
      "Coordinate lawful intervention and search safeguards without exposure.",
    ],
    recommendedServices: [
      "private-advisory",
      "protection-restoration",
      "digital-reputation",
    ],
  },
  {
    id: "ceos-business-leaders",
    index: "04",
    title: "CEOs & Business Leaders",
    summary: "Building executive authority and stakeholder confidence.",
    focusAreas: [
      "Develop thought leadership, speaking engagements, and executive profiles.",
      "Prepare leadership for high-stakes interviews and public statements.",
      "Align personal leadership credibility with organisational trust.",
    ],
    recommendedServices: [
      "public-image",
      "media-communications",
      "crisis-management",
    ],
  },
  {
    id: "family-offices",
    index: "05",
    title: "Family Offices & Family Businesses",
    summary: "Protecting institutional and generational reputations.",
    focusAreas: [
      "Safeguard legacy standing across generations and jurisdictions.",
      "Manage stakeholder communications and confidential risk monitoring.",
      "Provide discreet private advisory with coordinated legal alignment.",
    ],
    recommendedServices: [
      "private-advisory",
      "protection-restoration",
      "crisis-management",
    ],
  },
  {
    id: "public-figures-creators",
    index: "06",
    title: "Public Figures & Creators",
    summary: "Strengthening audience trust and public positioning.",
    focusAreas: [
      "Transition from broad attention to durable commercial authority.",
      "Combat impersonation accounts and protect digital ecosystems.",
      "Structure strategic media features and multilingual brand alignment.",
    ],
    recommendedServices: [
      "public-image",
      "protection-restoration",
      "creator-network",
    ],
  },
  {
    id: "corporations-organisations",
    index: "07",
    title: "Corporations & Organisations",
    summary: "Managing corporate reputation and strategic communications.",
    focusAreas: [
      "Coordinate corporate announcements, media outreach, and thought leadership.",
      "Establish crisis communication plans and internal response guidelines.",
      "Amplify business initiatives across regional and multicultural audiences.",
    ],
    recommendedServices: [
      "crisis-management",
      "media-communications",
      "creator-network",
    ],
  },
];
