export interface FrameworkStep {
  number: string;
  phase: string;
  label: string;
  description: string;
}

export interface StrategyScenario {
  id: string;
  label: string;
  title: string;
  points: string[];
  recommendedServices: string[];
}

export const FRAMEWORK_STEPS: FrameworkStep[] = [
  {
    number: "01",
    phase: "DISCOVER",
    label: "01 — DISCOVER",
    description:
      "Understand your circumstances, objectives and existing public perception.",
  },
  {
    number: "02",
    phase: "STRATEGISE",
    label: "02 — STRATEGISE",
    description:
      "Develop a bespoke reputation and communications roadmap.",
  },
  {
    number: "03",
    phase: "PROTECT",
    label: "03 — PROTECT",
    description:
      "Address vulnerabilities and establish preventive measures.",
  },
  {
    number: "04",
    phase: "RESTORE",
    label: "04 — RESTORE",
    description:
      "Implement appropriate reputation recovery initiatives.",
  },
  {
    number: "05",
    phase: "AMPLIFY",
    label: "05 — AMPLIFY",
    description:
      "Activate relevant media, creators and digital communication channels.",
  },
  {
    number: "06",
    phase: "ELEVATE",
    label: "06 — ELEVATE",
    description:
      "Strengthen your professional identity and public authority.",
  },
  {
    number: "07",
    phase: "MONITOR",
    label: "07 — MONITOR",
    description:
      "Measure progress, identify emerging risks and continuously refine the strategy.",
  },
];

export const STRATEGY_SCENARIOS: StrategyScenario[] = [
  {
    id: "new-chapter",
    label: "Entrepreneur",
    title: "An Entrepreneur Entering a New Chapter",
    points: [
      "Establish a new professional identity.",
      "Showcase current business ventures.",
      "Develop a credible founder narrative.",
      "Explore relevant media opportunities.",
    ],
    recommendedServices: ["public-image", "digital-reputation", "media-communications"],
  },
  {
    id: "reputational-challenge",
    label: "Public Figure",
    title: "A Public Figure Facing Reputational Challenges",
    points: [
      "Assess existing public perception.",
      "Restructure public communications.",
      "Address inaccurate or unlawful content through appropriate channels.",
      "Establish a sustainable reputation recovery strategy.",
    ],
    recommendedServices: ["protection-restoration", "crisis-management"],
  },
  {
    id: "greater-authority",
    label: "Business Leader",
    title: "A Business Leader Seeking Greater Authority",
    points: [
      "Develop thought leadership content.",
      "Establish a professional digital presence.",
      "Explore interviews and speaking opportunities.",
      "Strengthen industry recognition.",
    ],
    recommendedServices: ["public-image", "media-communications", "digital-reputation"],
  },
  {
    id: "reputation-protection",
    label: "Private Individual",
    title: "A Private Individual Seeking Reputation Protection",
    points: [
      "Audit their digital footprint.",
      "Identify potential vulnerabilities.",
      "Establish confidential monitoring.",
      "Develop a proactive reputation protection strategy.",
    ],
    recommendedServices: ["private-advisory", "protection-restoration"],
  },
];
