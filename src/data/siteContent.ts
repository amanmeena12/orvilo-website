/**
 * ORVILO CORPORATE WEBSITE — CENTRALIZED EDITABLE CONTENT CONFIG
 * ============================================================================
 * Single source of truth for all confirmed company data, product statuses,
 * URLs, 6 services across 3 orbits, legal text, and editable placeholders.
 *
 * PLACEHOLDER INVENTORY (review before production launch):
 *  - [PLACEHOLDER: availability]       Header availability tag (currently hidden)
 *  - [PLACEHOLDER: vision_mission]     Vision & Mission copy (drafted from brief)
 *  - [PLACEHOLDER: founder_bio]        Aman Meena portrait & bio paragraph
 *  - [PLACEHOLDER: social_links]       Social profiles (hidden until confirmed)
 *  - [PLACEHOLDER: showreel_videos]    Motion Lab video slots (looping SVGs now)
 *  - [PLACEHOLDER: legal_details]      Privacy Policy & Terms registration info
 *  - [PLACEHOLDER: form_endpoint]      VITE_CONTACT_ENDPOINT env var for form
 *  - [PLACEHOLDER: ai_interviewer_logo] Temporary text wordmark until official logo exists
 *  - [PLACEHOLDER: ai_interviewer_live] liveUrl: null until public deployment is confirmed
 * ============================================================================
 */

export type ProductStatus = 'LIVE APPLICATION' | 'PREVIEW' | 'GITHUB PROJECT';

export interface ProductCta {
  label: string;
  url: string;
}

export interface ProductItem {
  id: 'vibeshield-ai' | 'krishimitra' | 'vidyazen' | 'ai-interviewer';
  slug: string;
  name: string;
  status: ProductStatus;
  liveUrl: string | null;
  primaryCTA: ProductCta | null;
  secondaryCTA: ProductCta;
  /** Internal test deployment reference only — not rendered as a main CTA */
  testDeployment?: string;
  category: string;
  tagline: string;
  shortDesc: string;
  overview: string;
  worldColor: string;
  worldInk: '#0B0C10' | '#F2EEE5';
  logoSrc: string | null;
  logoAlt: string;
  logoOnLightPlaque?: boolean;
  features: string[];
  howItWorks: { step: string; title: string; detail: string }[];
  disclaimer?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  contactSubject: string;
  description: string;
  bullets: string[];
}

export interface ServiceOrbit {
  id: 'software' | 'intelligence' | 'creativity';
  orbitNumber: '01' | '02' | '03';
  orbitLabel: string;
  title: string;
  shortTitle: string;
  accentVar: '--cobalt' | '--saffron' | '--tomato';
  accentHex: string;
  summary: string;
  services: ServiceItem[];
}

type RawProductItem = Omit<ProductItem, 'status' | 'primaryCTA'> & {
  configuredStatus: ProductStatus;
  configuredPrimaryCTA: ProductCta | null;
};

const rawProducts: RawProductItem[] = [
  {
    id: 'vibeshield-ai',
    slug: 'vibeshield-ai',
    name: 'VIBESHIELD AI',
    configuredStatus: 'PREVIEW',
    liveUrl: null,
    configuredPrimaryCTA: {
      label: 'Explore Preview',
      url: 'https://website-preview.vibeshield-ai.pages.dev',
    },
    secondaryCTA: {
      label: 'View on GitHub',
      url: 'https://github.com/amanmeena12/VIBESHIELD-AI',
    },
    testDeployment: 'https://bd745051.vibeshield-ai.pages.dev',
    category: 'AI Application Security — tools by ORVILO',
    tagline: 'Preview deployment for AI-assisted codebase security scanning & human-approved remediation.',
    shortDesc:
      'Public preview and test deployment for local code & configuration scanning, dependency checks, optional AI explanations, and MCP integration with explicit human approval.',
    overview:
      'VIBESHIELD AI is currently available as a preview and test deployment (not a permanent production service). It helps developers inspect AI-assisted codebases locally across files, configurations, and dependencies while requiring human approval before any remediation.',
    worldColor: '#1FB89A',
    worldInk: '#0B0C10',
    logoSrc: '/assets/logos/vibeshield-logo.png',
    logoAlt: 'VibeShield AI security logo',
    logoOnLightPlaque: true,
    features: [
      'Local code & configuration scanning',
      'Dependency & security checks',
      'Secure AI development workflows',
      'Optional AI-powered explanations',
      'Human approval before remediation',
      'Security-focused MCP integration',
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Scan locally',
        detail: 'Inspect project files, configuration, and dependencies inside your development workflow.',
      },
      {
        step: '02',
        title: 'Review context',
        detail: 'Read plain-language findings and optional AI-powered explanations for flagged lines.',
      },
      {
        step: '03',
        title: 'Approve or skip',
        detail: 'No remediation runs silently — human approval is required before any fix is applied.',
      },
    ],
    disclaimer: 'Preview / test deployment only. Helps identify risks. No tool can promise a hack-proof app.',
  },
  {
    id: 'krishimitra',
    slug: 'krishimitra',
    name: 'KRISHIMITRA',
    configuredStatus: 'LIVE APPLICATION',
    liveUrl: 'https://krishimitra-io9x.onrender.com/',
    configuredPrimaryCTA: {
      label: 'Visit Application',
      url: 'https://krishimitra-io9x.onrender.com/',
    },
    secondaryCTA: {
      label: 'View on GitHub',
      url: 'https://github.com/amanmeena12/KrishiMitra',
    },
    category: 'Smart Agriculture Business Management Software',
    tagline: 'Billing & POS, customer accounts, khata ledger, and business operations for agri shops.',
    shortDesc:
      'Live application for agriculture businesses covering billing & POS, customer & account management, khata / ledger management, and business operations & reporting.',
    overview:
      'KRISHIMITRA brings billing & POS, customer & account management, khata / ledger tracking, and business operations & reporting together in one practical system built for agricultural shops and dealers.',
    worldColor: '#7CC043',
    worldInk: '#0B0C10',
    logoSrc: '/assets/logos/krishimitra-logo.png',
    logoAlt: 'KrishiMitra logo',
    logoOnLightPlaque: true,
    features: [
      'Billing & POS',
      'Customer & account management',
      'Khata / ledger management',
      'Business operations & reporting',
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Billing & POS',
        detail: 'Create counter bills and record itemized transactions directly against shop accounts.',
      },
      {
        step: '02',
        title: 'Khata / ledger management',
        detail: 'Maintain customer balances, credit entries, and ledger settlements clearly.',
      },
      {
        step: '03',
        title: 'Operations & reporting',
        detail: 'Review daily billing, customer accounts, and business reporting from one workspace.',
      },
    ],
  },
  {
    id: 'vidyazen',
    slug: 'vidyazen',
    name: 'VIDYAZEN',
    configuredStatus: 'LIVE APPLICATION',
    liveUrl: 'https://vidyazen-smart-campus-erp-u4mv.onrender.com',
    configuredPrimaryCTA: {
      label: 'Visit Application',
      url: 'https://vidyazen-smart-campus-erp-u4mv.onrender.com',
    },
    secondaryCTA: {
      label: 'View on GitHub',
      url: 'https://github.com/amanmeena12/vidyazen-smart-campus-erp',
    },
    category: 'Smart Campus ERP by ORVILO',
    tagline: 'School & campus management with multi-role workflows for principals, teachers, and students.',
    shortDesc:
      'Live Smart Campus ERP supporting school & campus management, multi-role access, principal / teacher / student workflows, and digital campus operations.',
    overview:
      'VIDYAZEN is a Smart Campus ERP by ORVILO designed for institutional administration and digital campus operations, giving principals, teachers, and students structured multi-role workflows.',
    worldColor: '#2342FF',
    worldInk: '#F2EEE5',
    logoSrc: '/assets/logos/vidyazen-logo.png',
    logoAlt: 'Vidyazen Smart School and College ERP logo',
    logoOnLightPlaque: true,
    features: [
      'School & campus management',
      'Multi-role access',
      'Principal / teacher / student workflows',
      'Institutional administration',
      'Digital campus operations',
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Multi-role access',
        detail: 'Principals, teachers, and students sign into role-scoped campus workspaces.',
      },
      {
        step: '02',
        title: 'Institutional administration',
        detail: 'Coordinate school and college operations cleanly across departments and roles.',
      },
      {
        step: '03',
        title: 'Digital campus operations',
        detail: 'Keep day-to-day academic and administrative workflows organized in one ERP.',
      },
    ],
  },
  {
    id: 'ai-interviewer',
    slug: 'ai-interviewer',
    name: 'AI INTERVIEWER',
    configuredStatus: 'GITHUB PROJECT',
    // [PLACEHOLDER: ai_interviewer_live] Set liveUrl to a verified URL when publicly deployed; UI will automatically switch to LIVE APPLICATION + "Visit Application"
    liveUrl: null,
    configuredPrimaryCTA: null,
    secondaryCTA: {
      label: 'Explore on GitHub',
      url: 'https://github.com/amanmeena12/meena-ai-pro-interview',
    },
    category: 'AI-powered interview preparation and assessment project',
    tagline: 'AI-powered interview preparation and assessment project.',
    shortDesc:
      'Open-source repository for an AI-powered interview preparation and assessment project. No public live deployment URL is confirmed yet.',
    overview:
      'AI INTERVIEWER is an AI-powered interview preparation and assessment project maintained by Aman Meena on GitHub. It focuses on structured interview practice and evaluation workflows without published commercial pricing or confirmed public deployment.',
    worldColor: '#FF5C8A',
    worldInk: '#0B0C10',
    // [PLACEHOLDER: ai_interviewer_logo] Temporary clean text-based wordmark until an official logo asset is supplied
    logoSrc: null,
    logoAlt: 'AI INTERVIEWER temporary text wordmark',
    features: [
      'Structured interview preparation workflows',
      'Question-and-response assessment flow',
      'Source repository available on GitHub',
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Preparation flow',
        detail: 'Organizes technical and behavioral interview practice prompts into guided sessions.',
      },
      {
        step: '02',
        title: 'Assessment structure',
        detail: 'Evaluates candidate responses against structured interview criteria.',
      },
      {
        step: '03',
        title: 'GitHub repository',
        detail: 'Available as a source repository on GitHub; no public web app URL is confirmed.',
      },
    ],
    disclaimer: 'Source repository project on GitHub. No confirmed public live web deployment yet.',
  },
];

// Automatically promote liveUrl -> LIVE APPLICATION + "Visit Application" when provided
const products: ProductItem[] = rawProducts.map((p) => {
  const hasLiveOverride = p.id === 'ai-interviewer' && p.liveUrl !== null;
  const status: ProductStatus = hasLiveOverride ? 'LIVE APPLICATION' : p.configuredStatus;
  const primaryCTA: ProductCta | null = hasLiveOverride && p.liveUrl
    ? { label: 'Visit Application', url: p.liveUrl }
    : p.configuredPrimaryCTA;

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    status,
    liveUrl: p.liveUrl,
    primaryCTA,
    secondaryCTA: p.secondaryCTA,
    testDeployment: p.testDeployment,
    category: p.category,
    tagline: p.tagline,
    shortDesc: p.shortDesc,
    overview: p.overview,
    worldColor: p.worldColor,
    worldInk: p.worldInk,
    logoSrc: p.logoSrc,
    logoAlt: p.logoAlt,
    logoOnLightPlaque: p.logoOnLightPlaque,
    features: p.features,
    howItWorks: p.howItWorks,
    disclaimer: p.disclaimer,
  };
});

export const siteContent = {
  brand: {
    name: 'ORVILO',
    positioning: 'Technology That Moves Businesses Forward.',
    statement: 'ORVILO — Software. Intelligence. Creativity.',
    tagline: 'ORVILO — Software. Intelligence. Creativity.',
    business: [
      'Business Management Software',
      'AI Plugins & Tools',
      'Animation Video Production',
    ],
    heroHeadline: {
      line1: 'Building Intelligent',
      line1Highlight: 'Intelligent',
      line2: 'Software. Creating',
      line3: "What's Next.",
      line3Highlight: "What's Next.",
    },
    heroSubcopy:
      'Technology That Moves Businesses Forward. ORVILO builds business management software, AI-powered products and digital experiences that help businesses and people move forward.',
    // [PLACEHOLDER: availability] Set true only when founder confirms availability badge
    showAvailabilityChip: false,
    availabilityText: 'Available for select projects',
    location: 'BTM Stage 1, Bangalore, Karnataka, India',
    officialEmail: 'orvilo.officialteam@gmail.com',
    ownerEmail: 'amanmeena96446@gmail.com',
    founder: {
      name: 'Aman Meena',
      role: 'Founder & Owner',
      // [PLACEHOLDER: founder_bio] Replace with founder-approved portrait URL and bio text
      portraitSrc: null as string | null,
      portraitAlt: 'Portrait placeholder for Aman Meena, Founder & Owner of ORVILO',
      bioPlaceholder:
        '[PLACEHOLDER: Confirm bio with Aman Meena] Founder & Owner of ORVILO in BTM Stage 1, Bangalore, focused on business management software, AI plugins & tools, and creative video production.',
    },
    copyright: '© 2026 ORVILO',
    // [PLACEHOLDER: social_links] Hidden until confirmed real URLs are provided
    socialLinks: [] as { label: string; href: string }[],
  },

  manifesto: {
    tag: '§01 / STUDIO',
    text: 'ORVILO builds practical software, thoughtful intelligence, and kinetic creativity for businesses ready to work with clarity. Every product starts from real daily workflows, strips away friction, and stays honest about what technology can and cannot do.',
    highlights: [
      { word: 'software', color: 'var(--cobalt)' },
      { word: 'intelligence', color: 'var(--saffron)' },
      { word: 'creativity', color: 'var(--tomato)' },
    ],
  },

  services: [
    {
      id: 'software',
      orbitNumber: '01',
      orbitLabel: 'ORBIT 01 · SOFTWARE',
      title: 'Software Engineering & Platforms',
      shortTitle: 'Software',
      accentVar: '--cobalt',
      accentHex: '#2342FF',
      summary:
        'Business management software, custom software solutions, and ERP & SaaS platforms built around real operational workflows.',
      services: [
        {
          id: 'business-management-software',
          number: '01',
          title: 'Business Management Software Development',
          contactSubject: 'Business management software',
          description:
            'Operational software tailored to daily billing, inventory, ledgers, and institutional administration.',
          bullets: [
            'Billing, accounts, and ledger workflow digitization',
            'Role-based operational dashboards for teams and staff',
            'Structured reporting across daily business operations',
          ],
        },
        {
          id: 'custom-software-solutions',
          number: '02',
          title: 'Custom Software Solutions',
          contactSubject: 'Custom software / ERP & SaaS',
          description:
            'Dedicated applications engineered for specific domain requirements where off-the-shelf tools fall short.',
          bullets: [
            'Custom web applications and internal operational tools',
            'Data modeling and structured API design',
            'Maintainable architecture shaped around actual workflows',
          ],
        },
        {
          id: 'erp-saas-development',
          number: '03',
          title: 'ERP & SaaS Development',
          contactSubject: 'Custom software / ERP & SaaS',
          description:
            'Multi-role software platforms and cloud-ready SaaS products built for organizations and recurring operations.',
          bullets: [
            'Multi-role access control and tenant-aware structure',
            'Institutional and enterprise administrative modules',
            'End-to-end SaaS interface and backend implementation',
          ],
        },
      ],
    },
    {
      id: 'intelligence',
      orbitNumber: '02',
      orbitLabel: 'ORBIT 02 · INTELLIGENCE',
      title: 'AI Tools & Business Automation',
      shortTitle: 'Intelligence',
      accentVar: '--saffron',
      accentHex: '#FFB000',
      summary:
        'Practical AI tools, plugins, integrations, and AI-powered business automation that keep humans in control.',
      services: [
        {
          id: 'ai-tools-plugins',
          number: '04',
          title: 'AI Tools, Plugins & Integrations',
          contactSubject: 'AI tools / plugins / automation',
          description:
            'Focused AI extensions, MCP tools, and model integrations embedded cleanly into developer and business tools.',
          bullets: [
            'AI-powered plugins and editor/workflow extensions',
            'Security-focused and utility MCP integrations',
            'Human-in-the-loop review and explanation interfaces',
          ],
        },
        {
          id: 'ai-business-automation',
          number: '05',
          title: 'AI-powered Business Automation',
          contactSubject: 'AI tools / plugins / automation',
          description:
            'Assisted workflows that reduce manual repetition while preserving clear human oversight and auditability.',
          bullets: [
            'Automated classification, summarization, and routing helpers',
            'Structured AI-assisted operational pipelines',
            'Clear boundaries and fallback handling for daily reliability',
          ],
        },
      ],
    },
    {
      id: 'creativity',
      orbitNumber: '03',
      orbitLabel: 'ORBIT 03 · CREATIVITY',
      title: 'Animation & Creative Video',
      shortTitle: 'Creativity',
      accentVar: '--tomato',
      accentHex: '#FF4D2E',
      summary:
        '2D/3D animation and creative video production designed to explain products and present brands with clarity.',
      services: [
        {
          id: 'animation-video-production',
          number: '06',
          title: '2D/3D Animation and Creative Video Production',
          contactSubject: 'Animation & video',
          description:
            'Motion design, product explainers, promotional reels, and visual storytelling crafted frame by frame.',
          bullets: [
            '2D and 3D product animation sequences',
            'Product explainer and promotional video production',
            'Brand storytelling and kinetic visual assets',
          ],
        },
      ],
    },
  ] as ServiceOrbit[],

  products,

  contactSubjects: [
    'General inquiry',
    'Business management software',
    'Custom software / ERP & SaaS',
    'AI tools / plugins / automation',
    'Animation & video',
    'Product enquiry',
  ],

  principles: [
    {
      number: '01',
      title: 'Built for real businesses.',
      detail: 'Software shaped around actual shop counters, school offices, and developer desks — not abstract slide decks.',
      icon: 'grid' as const,
    },
    {
      number: '02',
      title: 'Smart where it helps, human where it matters.',
      detail: 'Automation assists the repetitive work; people keep final judgment on approvals, security, and decisions.',
      icon: 'node' as const,
    },
    {
      number: '03',
      title: 'Designed to be clear, not complicated.',
      detail: 'Readable interfaces, direct workflows, and zero unnecessary noise between a team and its daily work.',
      icon: 'eye' as const,
    },
    {
      number: '04',
      title: 'Honest about what we build.',
      detail: 'Live applications, preview deployments, and source repositories are labelled accurately with zero inflated claims.',
      icon: 'seal' as const,
    },
  ],

  visionMission: {
    // [PLACEHOLDER: vision_mission] Drafted from brief — confirm or refine with Aman Meena
    visionTag: '[07A] VISION // EDITABLE',
    visionHeading: 'Technology That Moves Businesses Forward.',
    visionBody:
      'To build dependable software, grounded AI tools, and expressive digital media that give businesses and institutions greater clarity and momentum.',
    missionTag: '[07B] MISSION // EDITABLE',
    missionHeading: 'Craft software, intelligence, and story under one roof.',
    missionBody:
      'We pair structured engineering with human-centered AI and thoughtful animation so growing organizations can adopt modern systems without losing control.',
  },

  aboutPhilosophy: [
    {
      step: '01',
      title: 'Start with the workflow',
      body: 'Before writing interface code, we map how the billing desk, campus office, or developer actually works.',
    },
    {
      step: '02',
      title: 'Keep intelligence accountable',
      body: 'AI tools should explain their reasoning and invite human review rather than acting as opaque black boxes.',
    },
    {
      step: '03',
      title: 'Respect craft and speed',
      body: 'Clarity in typography, motion, and structure makes serious software easier to learn and trust.',
    },
    {
      step: '04',
      title: 'Ship honestly',
      body: 'No inflated metrics or vague promises — just working software, clear scopes, and steady iteration.',
    },
  ],

  servicesProcess: ['Talk', 'Plan', 'Build', 'Refine', 'Launch'],

  productScreens: {
    'vibeshield-ai': {
      desktopSrc: '/assets/screens/vibeshield-ai-desktop.webp',
      mobileSrc: '/assets/screens/vibeshield-ai-mobile.webp',
      alt: 'VibeShield AI preview website desktop interface showing local-first application security toolkit by ORVILO',
      hostLabel: 'website-preview.vibeshield-ai.pages.dev',
    },
    krishimitra: {
      desktopSrc: '/assets/screens/krishimitra-desktop.webp',
      mobileSrc: '/assets/screens/krishimitra-mobile.webp',
      alt: 'KrishiMitra live application interface for agriculture business billing, GST, and Khata workflows',
      hostLabel: 'krishimitra-io9x.onrender.com',
    },
    vidyazen: {
      desktopSrc: '/assets/screens/vidyazen-desktop.webp',
      mobileSrc: '/assets/screens/vidyazen-mobile.webp',
      alt: 'Vidyazen Smart Campus ERP live application interface for educational institutions by ORVILO',
      hostLabel: 'vidyazen-smart-campus-erp-u4mv.onrender.com',
    },
    'ai-interviewer': {
      desktopSrc: null,
      mobileSrc: null,
      alt: 'AI Interviewer GitHub source repository overview',
      hostLabel: 'github.com/amanmeena12/meena-ai-pro-interview',
    },
  } as Record<
    ProductItem['id'],
    { desktopSrc: string | null; mobileSrc: string | null; alt: string; hostLabel: string }
  >,

  creativeTimeline: {
    tag: '[05] CREATIVE STUDIO // THE TIMELINE',
    title: 'Sample frames in motion.',
    note: 'SAMPLE MOTION — real work coming. Replaceable with MP4/WebM showreel clips when ready.',
    tracks: [
      { id: '2d', index: '01', label: '2D Animation', duration: '00:12', caption: 'Vector keyframe & curve timing study' },
      { id: '3d', index: '02', label: '3D Animation', duration: '00:15', caption: 'Wireframe mesh rig & camera axis gizmo' },
      { id: 'promo', index: '03', label: 'Promo Video', duration: '00:10', caption: 'Editorial title sequence shader study' },
      { id: 'explainer', index: '04', label: 'Product Explainer', duration: '00:18', caption: 'Interface choreography & node flow' },
      { id: 'story', index: '05', label: 'Brand Story', duration: '00:20', caption: 'Spatial sequence rhythm & motion grid' },
    ],
  },

  navigation: [
    { label: 'Home', path: '/', code: '01' },
    { label: 'About', path: '/about', code: '02' },
    { label: 'Products', path: '/products', code: '03' },
    { label: 'Services', path: '/services', code: '04' },
    { label: 'Contact', path: '/contact', code: '05' },
  ],
};
