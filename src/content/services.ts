import { SITE } from "./site";

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  index: string;
  ecosystemLabel: string;
  title: string;
  headline: string;
  shortDescription: string;
  intro: string;
  problem: string;
  deliverables: string[];
  audiences: string[];
  frameworkSteps: string[];
  expectations: string[];
  faqs: ServiceFAQ[];
  disclaimer?: string;
  relatedSlugs: [string, string];
  metaTitle: string;
  metaDescription: string;
  closingLine?: string;
}

export interface EcosystemDimension {
  index: string;
  name: string;
  description: string;
  serviceSlug: string;
}

export const ECOSYSTEM_DIMENSIONS: EcosystemDimension[] = [
  {
    index: "01",
    name: "PERCEPTION PROTECT",
    description:
      "Safeguard your reputation and identify potential risks before they escalate.",
    serviceSlug: "protection-restoration",
  },
  {
    index: "02",
    name: "PERCEPTION RESTORE",
    description:
      "Rebuild credibility and address existing reputational challenges.",
    serviceSlug: "protection-restoration",
  },
  {
    index: "03",
    name: "PERCEPTION RESPONSE",
    description:
      "Manage crises through coordinated and strategic communication.",
    serviceSlug: "crisis-management",
  },
  {
    index: "04",
    name: "PERCEPTION AMPLIFY",
    description:
      "Extend the reach of your narrative through media and creator networks.",
    serviceSlug: "creator-network",
  },
  {
    index: "05",
    name: "PERCEPTION ELEVATE",
    description:
      "Strengthen your authority, professional identity and public positioning.",
    serviceSlug: "public-image",
  },
  {
    index: "06",
    name: "PERCEPTION INTELLIGENCE",
    description:
      "Monitor public perception, digital activity and emerging risks.",
    serviceSlug: "digital-reputation",
  },
  {
    index: "07",
    name: "PERCEPTION PRIVATE",
    description:
      "Access confidential and personalised reputation advisory.",
    serviceSlug: "private-advisory",
  },
];

export const REGIONAL_PUBLICATIONS = [
  "Khaleej Times",
  "Gulf News",
  "UAE Stories",
  "Entrepreneurial Arabia",
] as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: "protection-restoration",
    index: "01",
    ecosystemLabel: "Perception Protect & Restore",
    title: "Reputation Protection & Restoration",
    headline: "Protect What You Have Built.",
    shortDescription:
      "Comprehensive reputation audits, lawful content intervention, impersonation reporting, and long-term credibility safeguards.",
    intro:
      "Our approach prioritises lawful intervention, factual communication and sustainable reputation recovery. We audit your digital footprint, address potentially damaging or fraudulent material, and rebuild stakeholder confidence with precision.",
    problem:
      "Inaccurate articles, digital impersonation, and unaddressed legacy content can distort how partners, institutions, and the public assess your name—often long before you are invited to speak.",
    deliverables: [
      "Comprehensive reputation audits.",
      "Identification of potentially damaging online content.",
      "Eligible content removal assistance.",
      "Digital impersonation and fraudulent profile reporting.",
      "Defamatory and misleading publication management.",
      "Credibility restoration strategies.",
      "Stakeholder confidence building.",
      "Legal support and coordination.",
      "Long term reputation safeguards.",
    ],
    audiences: [
      "Entrepreneurs & Founders",
      "High Net Worth & Ultra High Net Worth Individuals",
      "Public Figures & Creators",
      "Corporations & Organisations",
    ],
    frameworkSteps: ["01 — DISCOVER", "03 — PROTECT", "04 — RESTORE", "07 — MONITOR"],
    expectations: [
      "Confidential initial consultation and signed non-disclosure agreements.",
      "Bespoke strategic roadmap built around legal and factual realities.",
      "Legal coordination where required alongside communication strategy.",
      "Weekly performance reporting and continuous strategic monitoring.",
    ],
    faqs: [
      {
        question: "Can you guarantee the removal of negative articles or posts?",
        answer:
          "No. Content removal is subject to legal grounds, platform policies and individual circumstances. We prioritise lawful intervention, eligible removal assistance, and factual communication alongside longer-term credibility restoration.",
      },
      {
        question: "How do you handle fraudulent profiles and digital impersonation?",
        answer:
          "We document impersonation evidence, coordinate platform-level reporting through official policy channels, and align legal documentation where required to protect your identity.",
      },
      {
        question: "Do you work alongside our existing legal counsel?",
        answer:
          "Yes. We regularly coordinate with legal advisors so public communications, formal notices, and reputation recovery efforts reinforce rather than complicate legal proceedings.",
      },
      {
        question: "Is the engagement kept strictly confidential?",
        answer:
          "Yes. Discretion is foundational to every engagement, supported by signed non-disclosure agreements, dedicated communication channels, and client approval prior to any public action.",
      },
    ],
    disclaimer: SITE.disclaimers.contentRemoval,
    relatedSlugs: ["crisis-management", "digital-reputation"],
    metaTitle: "Reputation Protection & Restoration",
    metaDescription:
      "Protect what you have built with comprehensive reputation audits, lawful content intervention, impersonation reporting, and credibility restoration in Dubai and globally.",
  },
  {
    slug: "crisis-management",
    index: "02",
    ecosystemLabel: "Perception Response",
    title: "Crisis Management",
    headline: "When Every Second Matters.",
    shortDescription:
      "Immediate assessment, coordinated public statements, media training, and fact-based misinformation response during critical moments.",
    intro:
      "When a reputational threat emerges, uncoordinated reactions compound damage. We provide rapid situation assessment, disciplined communications planning, and measured execution to stabilise public perception and protect stakeholder trust.",
    problem:
      "Fast-moving misinformation, hostile commentary, or sudden media scrutiny can escalate within hours. Without a unified strategy across statements, social channels, and legal counsel, narratives harden before facts are heard.",
    deliverables: [
      "Rapid situation assessment.",
      "Crisis communication planning.",
      "Public statement development.",
      "Interview preparation and media training.",
      "Social media response management.",
      "Public sentiment monitoring.",
      "Fact based misinformation response.",
      "Internal communication guidelines.",
      "Legal and media coordination.",
      "Post crisis reputation recovery.",
    ],
    audiences: [
      "CEOs & Business Leaders",
      "Actors & Celebrities",
      "Family Offices & Family Businesses",
      "Corporations & Organisations",
    ],
    frameworkSteps: ["01 — DISCOVER", "02 — STRATEGISE", "03 — PROTECT", "04 — RESTORE"],
    expectations: [
      "Crisis support arrangements with a dedicated communication channel.",
      "Rapid alignment between executive leadership, legal counsel, and communications.",
      "Client approval prior to every external statement or public communication.",
      "Structured post-crisis recovery roadmap and continuous sentiment monitoring.",
    ],
    closingLine: "Immediate attention. Coordinated action. Measured execution.",
    faqs: [
      {
        question: "How quickly can Perception engage during an active crisis?",
        answer:
          "We structure crisis support arrangements specifically for time-sensitive situations, beginning with a confidential rapid situation assessment to establish immediate communication boundaries.",
      },
      {
        question: "Should we issue a public statement immediately?",
        answer:
          "Not always. Every statement is weighed against legal exposure, public sentiment trajectory, and stakeholder expectations before any response is approved and released.",
      },
      {
        question: "How do you address misinformation circulating on social platforms?",
        answer:
          "We pair real-time public sentiment monitoring with fact-based misinformation responses, internal communication guidelines, and coordinated media or platform escalation where warranted.",
      },
      {
        question: "What happens once the immediate situation stabilises?",
        answer:
          "We transition into post-crisis reputation recovery—rebuilding search visibility, stakeholder confidence, and long-term narrative strength.",
      },
    ],
    relatedSlugs: ["protection-restoration", "private-advisory"],
    metaTitle: "Crisis Management & Rapid Response",
    metaDescription:
      "Immediate crisis communication planning, public statement development, sentiment monitoring, and post-crisis reputation recovery for leaders and organisations.",
  },
  {
    slug: "digital-reputation",
    index: "03",
    ecosystemLabel: "Perception Intelligence & Digital",
    title: "Digital Reputation",
    headline: "Your First Impression Begins With a Search.",
    shortDescription:
      "Search engine reputation management, personal and corporate digital ecosystems, and continuous footprint monitoring.",
    intro:
      "We can develop a digital ecosystem that accurately reflects your professional identity and strengthens your online credibility across search results, owned platforms, and professional profiles.",
    problem:
      "Before a meeting, investment, or partnership begins, stakeholders search your name. Outdated coverage, fragmented profiles, or thin owned assets leave your first impression in the hands of algorithms.",
    deliverables: [
      "Google search reputation management.",
      "Personal and corporate website development.",
      "Search engine optimisation.",
      "Professional profile optimisation.",
      "Strategic article development.",
      "Digital authority building.",
      "Social media restructuring.",
      "Personal branding.",
      "Continuous digital footprint monitoring.",
    ],
    audiences: [
      "Entrepreneurs & Founders",
      "CEOs & Business Leaders",
      "Public Figures & Creators",
      "Corporations & Organisations",
    ],
    frameworkSteps: ["01 — DISCOVER", "02 — STRATEGISE", "06 — ELEVATE", "07 — MONITOR"],
    expectations: [
      "Full audit of current search results and digital footprint vulnerabilities.",
      "Coordinated development of owned websites, profiles, and authoritative editorial.",
      "Consistent alignment between digital presence and genuine achievements.",
      "Ongoing monitoring to track shifts in search visibility and emerging risks.",
    ],
    closingLine: "Be recognised for what defines you.",
    faqs: [
      {
        question: "How does search reputation management work without fabricating content?",
        answer:
          "We strengthen accurate, verifiable digital assets—including personal and corporate websites, optimised professional profiles, and strategic articles—so search results reflect your genuine work and authority.",
      },
      {
        question: "Do you build personal or executive websites as part of this work?",
        answer:
          "Yes. Personal and corporate website development, alongside search engine optimisation and profile restructuring, forms a core pillar of an authoritative digital ecosystem.",
      },
      {
        question: "How long does it take to see shifts in search perception?",
        answer:
          "Search ecosystems evolve steadily rather than overnight. We provide weekly performance reporting and continuous monitoring as new authoritative assets index and mature.",
      },
      {
        question: "Does this replace social media or press coverage?",
        answer:
          "No—it connects them. Search visibility works strongest when owned websites, social profiles, and credible media features reinforce one cohesive narrative.",
      },
    ],
    relatedSlugs: ["public-image", "media-communications"],
    metaTitle: "Digital Reputation & Search Visibility",
    metaDescription:
      "Strengthen Google search visibility, build personal and corporate websites, optimise professional profiles, and monitor your digital footprint.",
  },
  {
    slug: "media-communications",
    index: "04",
    ecosystemLabel: "Perception Amplify",
    title: "Media & Strategic Communications",
    headline: "Credibility Meets Visibility.",
    shortDescription:
      "Strategic press placements, organic editorial outreach, executive interviews, podcast appearances, and thought leadership.",
    intro:
      "Purposeful media visibility builds institutional trust when grounded in substance. We facilitate strategic press outreach, thought leadership, and reputation-focused storytelling tailored to the right publications and audiences.",
    problem:
      "Generic publicity creates noise without authority. Without disciplined editorial framing and credible publication alignment, executive announcements and business milestones fail to shape lasting perception.",
    deliverables: [
      "Strategic press placements.",
      "Organic editorial outreach.",
      "Executive and celebrity interviews.",
      "Professional profile features.",
      "Podcast appearances.",
      "Business announcements.",
      "Thought leadership articles.",
      "Corporate communications.",
      "Reputation focused storytelling.",
    ],
    audiences: [
      "Entrepreneurs & Founders",
      "CEOs & Business Leaders",
      "Actors & Celebrities",
      "Corporations & Organisations",
    ],
    frameworkSteps: ["02 — STRATEGISE", "05 — AMPLIFY", "06 — ELEVATE", "07 — MONITOR"],
    expectations: [
      "Editorial positioning grounded in authentic business ventures and achievements.",
      "Interview preparation and narrative alignment before every media appearance.",
      "Client review and formal approval ahead of all public communications.",
      "Transparent handling of editorial and commercial placement distinctions.",
    ],
    closingLine: "Visibility with purpose. Exposure with credibility.",
    faqs: [
      {
        question: "Which regional media publications can Perception facilitate outreach with?",
        answer:
          "Potential regional media opportunities include Khaleej Times, Gulf News, UAE Stories, and Entrepreneurial Arabia, alongside broader industry and podcast channels aligned with your profile.",
      },
      {
        question: "Are specific media placements guaranteed?",
        answer:
          "No. Publication opportunities are subject to editorial approval and applicable commercial arrangements. We prepare compelling, credible angles and coordinate every step transparently.",
      },
      {
        question: "Do you draft thought leadership articles and executive interviews?",
        answer:
          "Yes. We develop thought leadership concepts, corporate announcements, and interview talking points—always subject to your direct review and approval prior to release.",
      },
      {
        question: "How does media work connect with digital reputation?",
        answer:
          "Credible editorial features and profile interviews strengthen both public authority and search engine visibility when integrated into your wider digital ecosystem.",
      },
    ],
    disclaimer: SITE.disclaimers.publications,
    relatedSlugs: ["creator-network", "public-image"],
    metaTitle: "Media & Strategic Communications",
    metaDescription:
      "Strategic press placements, organic editorial outreach, executive interviews, and thought leadership across Dubai, the Middle East, and global channels.",
  },
  {
    slug: "creator-network",
    index: "05",
    ecosystemLabel: "Perception Amplify",
    title: "Creator Network & Narrative Amplification",
    headline: "Your Narrative. Amplified.",
    shortDescription:
      "Access over 450 creators across 75 nationalities with a combined potential audience of 100M for targeted, multilingual communication.",
    intro:
      "Modern reputation travels through voices people already trust. Through our creator network—spanning 450+ creators across 75 nationalities and a combined potential audience of 100M—we distribute credible narratives to exact geographic and demographic audiences.",
    problem:
      "Traditional press alone rarely reaches multicultural or digital-native communities. Conversely, unvetted influencer campaigns can dilute executive credibility rather than strengthen it.",
    deliverables: [
      "Select creators aligned with your industry and objectives.",
      "Distribute credible stories across relevant audiences.",
      "Develop multilingual communication campaigns.",
      "Increase awareness of your professional and social initiatives.",
      "Reach specific geographic and demographic audiences.",
      "Strengthen the visibility of your business ventures.",
      "Develop targeted creator campaigns.",
    ],
    audiences: [
      "Entrepreneurs & Founders",
      "Actors & Celebrities",
      "Public Figures & Creators",
      "Corporations & Organisations",
    ],
    frameworkSteps: ["02 — STRATEGISE", "05 — AMPLIFY", "06 — ELEVATE", "07 — MONITOR"],
    expectations: [
      "Careful creator vetting to protect brand tone and reputation.",
      "Multilingual messaging tailored across regional and global demographics.",
      "Clear alignment with business ventures and social initiatives.",
      "Client approval on messaging and campaign reporting throughout execution.",
    ],
    closingLine: "The right narrative. The right audience. The right moment.",
    faqs: [
      {
        question: "What does the 100M combined potential audience figure represent?",
        answer:
          "It reflects the aggregate follower base across 450+ creators in our network spanning 75 nationalities. Combined audience figures may include overlapping followers and do not represent guaranteed campaign reach.",
      },
      {
        question: "How do you ensure creator communications match an executive or luxury brand?",
        answer:
          "We select creators strictly aligned with your industry, values, and objectives, establishing clear editorial guardrails and requiring client approval before any public rollout.",
      },
      {
        question: "Can campaigns run in multiple languages and regions?",
        answer:
          "Yes. With 75 nationalities represented in the network, we structure multilingual communication campaigns tailored to specific geographic and demographic audiences.",
      },
      {
        question: "Is this used for product promotion or reputation narratives?",
        answer:
          "Both business venture visibility and broader professional or social initiatives can be amplified, always anchored in authentic storytelling rather than generic promotion.",
      },
    ],
    disclaimer: SITE.disclaimers.audience,
    relatedSlugs: ["media-communications", "public-image"],
    metaTitle: "Creator Network & Amplification",
    metaDescription:
      "Amplify your narrative across 450+ vetted creators representing 75 nationalities and a combined potential audience of 100M.",
  },
  {
    slug: "public-image",
    index: "06",
    ecosystemLabel: "Perception Elevate",
    title: "Public Image & Personal Positioning",
    headline: "Build an Identity That Reflects Your Vision.",
    shortDescription:
      "Executive positioning, narrative restructuring, speaking opportunities, and strategic content grounded in genuine authority.",
    intro:
      "We aim to build a credible public identity supported by genuine actions, values and professional activities—aligning how you appear, speak, and lead with the chapter you are stepping into.",
    problem:
      "Leaders often outgrow their public image. When past ventures, fragmented social feeds, or low visibility no longer match current leadership responsibilities, strategic repositioning becomes essential.",
    deliverables: [
      "Personal brand development.",
      "Professional narrative restructuring.",
      "Public speaking opportunities.",
      "Interview and podcast preparation.",
      "Executive positioning.",
      "Business journey storytelling.",
      "Leadership and industry authority.",
      "Social impact and community initiatives.",
      "Strategic social media content.",
      "Professional photography and video content.",
    ],
    audiences: [
      "Entrepreneurs & Founders",
      "CEOs & Business Leaders",
      "Actors & Celebrities",
      "Public Figures & Creators",
    ],
    frameworkSteps: ["01 — DISCOVER", "02 — STRATEGISE", "06 — ELEVATE", "07 — MONITOR"],
    expectations: [
      "Deep discovery around your values, career milestones, and future direction.",
      "Cohesive narrative restructuring across spoken, written, and visual channels.",
      "Preparation for high-stakes interviews, podcasts, and public speaking stages.",
      "Measured, refined content production rather than high-volume noise.",
    ],
    faqs: [
      {
        question: "How is this different from conventional personal branding?",
        answer:
          "Conventional branding chases visibility for its own sake. We anchor positioning in genuine actions, values, and leadership credibility—aligning public identity with long-term institutional and commercial goals.",
      },
      {
        question: "Do you handle photography, video, and social media content?",
        answer:
          "Yes. Strategic social media content and professional photography and video direction can be integrated directly into your positioning roadmap.",
      },
      {
        question: "Can you help restructure a founder narrative before a new venture?",
        answer:
          "Yes. Narrative restructuring is one of our core engagements for founders entering a new chapter or executives stepping into broader industry leadership.",
      },
      {
        question: "Do I retain approval over all public materials?",
        answer:
          "Always. Client approval is required before any public communication, feature, or content release.",
      },
    ],
    relatedSlugs: ["digital-reputation", "media-communications"],
    metaTitle: "Public Image & Personal Positioning",
    metaDescription:
      "Personal brand development, narrative restructuring, executive positioning, and speaking preparation rooted in genuine credibility.",
  },
  {
    slug: "private-advisory",
    index: "07",
    ecosystemLabel: "Perception Private",
    title: "Private Client Advisory",
    headline: "Discretion Is Not Optional.",
    shortDescription:
      "Bespoke confidential reputation advisory for high-profile individuals, family offices, and principals with zero standardised packages.",
    intro:
      "Every engagement is designed around your individual circumstances, privacy requirements and objectives. Perception Private provides dedicated senior advisory with signed non-disclosure agreements, direct channels, and complete discretion.",
    problem:
      "For high-net-worth principals, family offices, and senior leaders, conventional agency retainers introduce unnecessary exposure, rigid templates, and unacceptable privacy risk.",
    deliverables: [
      "Confidential initial consultation.",
      "Dedicated reputation advisory.",
      "Bespoke strategic roadmap.",
      "Dedicated communication channel.",
      "Signed non-disclosure agreements.",
      "Crisis support arrangements.",
      "Legal coordination where required.",
      "Weekly performance reporting.",
      "Continuous strategic monitoring.",
      "Client approval before public communications.",
    ],
    audiences: [
      "High Net Worth & Ultra High Net Worth Individuals",
      "Family Offices & Family Businesses",
      "CEOs & Business Leaders",
      "Actors & Celebrities",
    ],
    frameworkSteps: ["01 — DISCOVER", "02 — STRATEGISE", "03 — PROTECT", "07 — MONITOR"],
    expectations: [
      "No standardised packages.",
      "No unnecessary exposure.",
      "No compromise on confidentiality.",
      "Your reputation. Your privacy. Our responsibility.",
    ],
    closingLine: "Your reputation. Your privacy. Our responsibility.",
    faqs: [
      {
        question: "Why are there no listed pricing tiers or standard packages?",
        answer:
          "Every reputation carries distinct context, risk, and privacy parameters. We design bespoke engagements following a confidential initial consultation rather than forcing complex circumstances into fixed packages.",
      },
      {
        question: "Are non-disclosure agreements signed prior to sharing sensitive details?",
        answer:
          "Yes. Signed non-disclosure agreements and dedicated communication channels are standard pillars of our Private Client Experience.",
      },
      {
        question: "Can Perception advise a family office across multiple principals?",
        answer:
          "Yes. We support family offices and family businesses in protecting both institutional standing and generational reputations under unified discretion protocols.",
      },
      {
        question: "Do you ever publish client names or case details without consent?",
        answer:
          "Never. Discretion is not optional—no unnecessary exposure and zero compromise on confidentiality govern every mandate.",
      },
    ],
    relatedSlugs: ["protection-restoration", "crisis-management"],
    metaTitle: "Private Client Advisory",
    metaDescription:
      "Confidential, bespoke reputation advisory with signed NDAs, dedicated channels, and continuous strategic monitoring for private principals and family offices.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
