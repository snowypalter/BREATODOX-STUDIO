export type PackageId = '48h-landing' | 'brand-web-kit' | 'custom-app-deck' | 'free-audit';

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: string;
  impact: string;
  imageAlt: string;
  clientType: string;
  timeline: string;
  recommendedPackage: PackageId;
  overview: string;
  challenge: string;
  solution: string;
  highlights: string[];
  outcomeMetric: string;
  imageSrc: string;
}

export interface StudioPillar {
  id: string;
  title: string;
  category: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface SocialFeedProof {
  id: string;
  handle: string;
  platform: 'Instagram' | 'TikTok';
  metric: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  url: string;
}

export interface PricingPackage {
  id: PackageId;
  name: string;
  price: string;
  badge?: string;
  description: string;
  deliverables: string[];
  ctaLabel: string;
  turnaround: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const STUDIO_CONTACT = {
  brandName: 'Breatodox Studio',
  founder: 'Nur Abdullah Kholiq',
  role: 'Clinical Pharmacist & Digital Product Builder',
  email: 'snowypalter@gmail.com',
  whatsappDisplay: '+62 878-2489-0792',
  whatsappNumber: '6287824890792',
  location: 'Worldwide Remote · GMT+7',
  credentialsUrl: 'https://snowypalter.github.io/Nur-Abdullah-Kholiq-Portofolio-LOKI/',
  githubUrl: 'https://github.com/snowypalter',
  linkedinUrl: 'https://www.linkedin.com/in/nur-abdullah-kholiq-905199295',
  instagramUrl: 'https://instagram.com/breatodox_',
  personalInstagramUrl: 'https://instagram.com/nurabdullahkholiq_',
  lakuInstagramUrl: 'https://instagram.com/lakufarma',
  lakuTiktokUrl: 'https://www.tiktok.com/@lakufarmaa',
} as const;

export const CARTOON_ASSETS = {
  heroCutout: '/assets/aistudio/hero-pharmacist-cutout-art_41fdf012.webp',
  directorPortrait: '/assets/aistudio/hero_director_portrait_1796740114255_5154cf75.jpg',
  pharmacistBottle: '/assets/aistudio/about_pharmacist_portrait_1796740114657_6b334e8c.jpg',
  cartoonAvatar: '/assets/aistudio/image_0af40fd5_0af40fd5.png',
  apothecaryEditorial: '/assets/aistudio/apothecary-editorial_876152e6.webp',
  repoCollage: '/assets/aistudio/repo-collage_117f716c.webp',
  qrOutro: '/assets/aistudio/qr-outro_3ee1eb53.png',
} as const;

export const STUDIO_PILLARS: StudioPillar[] = [
  {
    id: 'pillar-web-apps',
    title: 'Interactive HealthTech Web Apps',
    category: 'React · TypeScript · UI Systems',
    description:
      'Custom patient portals, blood-pressure modules, and 3D-inspired medication checkers engineered for mobile speed and zero-friction reading.',
    imageSrc: '/assets/aistudio/flashcard_web_apps_1796740114128_5cca102d.jpg',
    imageAlt: 'Illustrated laptop displaying floating health-tech and apothecary web application dashboards',
  },
  {
    id: 'pillar-pharmacy',
    title: 'Clinical Pharmacy Precision',
    category: 'DAGUSIBU · Patient Safety',
    description:
      'Grounded in real clinical pharmacy workflows—translating complex dosage rules, BUD/ED limits, and BPOM symbols into crystal-clear visuals.',
    imageSrc: '/assets/aistudio/flashcard_pharmacy_care_1796740113022_830cf376.jpg',
    imageAlt: 'Warm desk lamp illuminating an illustrated ceramic mortar, amber medicine bottle, and blister pack',
  },
  {
    id: 'pillar-studio',
    title: 'Creative Direction & Motion',
    category: 'Content · Video · Visual Storytelling',
    description:
      'Combining ring-light studio production, scripted short-form reels, and cohesive carousel templates tailored for healthcare brands.',
    imageSrc: '/assets/aistudio/flashcard_creative_studio_1796740115574_c850b1e8.jpg',
    imageAlt: 'Illustrated creator character with glasses at a desk with a ring light, camera, tablet, and sketchbook',
  },
  {
    id: 'pillar-archive',
    title: 'Editorial Journals & Brand Kits',
    category: 'Brand Identity · Copy · Design',
    description:
      'Long-form narrative craft, structured typography, and warm tactile aesthetics that help modern founders stand apart from generic templates.',
    imageSrc: '/assets/aistudio/flashcard_archive_journal_1796740116092_22e3402b.jpg',
    imageAlt: 'Illustrated leather desk mat with polaroid photographs, fountain pen, and botanical leaves',
  },
];

export const SOCIAL_PROOFS: SocialFeedProof[] = [
  {
    id: 'laku-ig',
    handle: '@lakufarma',
    platform: 'Instagram',
    metric: '99+ Educational Posts',
    description:
      'Consistent pharmacy education carousels covering cholesterol, blood sugar, pediatric cough safety, and preventive health.',
    imageSrc: '/assets/aistudio/laku-instagram-proof_f7ab9fc9.png',
    imageAlt: 'Instagram profile feed for Apotek Laku Farma showing 99 health education posts',
    url: 'https://instagram.com/lakufarma',
  },
  {
    id: 'laku-tiktok',
    handle: '@lakufarmaa',
    platform: 'TikTok',
    metric: '74.9K+ Peak Views',
    description:
      'High-retention short-form medication explainers reaching 55.9K, 65.3K, and 74.9K views organically without paid ads.',
    imageSrc: '/assets/aistudio/laku-tiktok-proof_1ef3f337.png',
    imageAlt: 'TikTok profile feed for Apotek Laku Farma showing pinned videos with over 55K to 74K views',
    url: 'https://www.tiktok.com/@lakufarmaa',
  },
  {
    id: 'breatodox-ig',
    handle: '@breatodox_',
    platform: 'Instagram',
    metric: '31 Editorial Works',
    description:
      'Studio visual essays, typographic posters ("Anatomy of Dualism", "The Paradox of Choice"), and motion experiments.',
    imageSrc: '/assets/aistudio/personal-instagram-proof_821e2719.jpg',
    imageAlt: 'Instagram profile feed for Breatodox creative studio showing 31 visual design posts',
    url: 'https://instagram.com/breatodox_',
  },
  {
    id: 'personal-ig',
    handle: '@nurabdullahkholiq_',
    platform: 'Instagram',
    metric: '6.4K Monthly Views',
    description:
      'Personal nature photography journal and minimalist visual direction balancing poetic captions with disciplined editorial framing.',
    imageSrc: '/assets/aistudio/personal-instagram-creative-proof_b2938e5f.jpg',
    imageAlt: 'Instagram profile feed for Nur Abdullah Kholiq showing nature photography series',
    url: 'https://instagram.com/nurabdullahkholiq_',
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'tensi-care',
    title: 'TENSI CARE',
    category: 'HealthTech Web App',
    impact:
      'Interactive patient education platform with clean navigation and 6+ medical modules designed to improve daily blood pressure literacy.',
    imageAlt: 'TENSI CARE clinical patient education platform interface screenshot',
    clientType: 'Preventive Cardiology & Patient Care',
    timeline: '48h Sprint',
    recommendedPackage: 'custom-app-deck',
    overview:
      'TENSI CARE translates complex hypertension guidelines into an approachable, structured web application that patients and clinicians can navigate effortlessly on mobile or tablet.',
    challenge:
      'Patients newly diagnosed with hypertension often struggle with dense medical brochures and fragmented advice, leading to poor adherence.',
    solution:
      'Architected a calm, clinical-grade interface featuring 6+ bite-sized medical modules, clear visual reading zones, and zero-clutter navigation.',
    highlights: [
      '6+ structured medical education modules',
      'Mobile-first clinical reading hierarchy',
      'Accessible typography and high-contrast vital status indicators',
      'Instant chapter navigation with progress tracking',
    ],
    outcomeMetric: '6+ interactive medical modules unified in one frictionless patient flow',
    imageSrc: '/assets/aistudio/project-tensi-care_ca903977.webp',
  },
  {
    id: 'ruang-obat',
    title: 'Ruang Obat',
    category: 'Interactive Product UI',
    impact:
      'Interactive 3D-inspired packaging checker and educational guide built for high user clarity and safer medication understanding.',
    imageAlt: 'Ruang Obat interactive medication guide interface screenshot',
    clientType: 'Pharmacy & Medication Education',
    timeline: '5-Day UI Sprint',
    recommendedPackage: 'custom-app-deck',
    overview:
      'Ruang Obat bridges the gap between physical pharmaceutical packaging and digital patient guidance through an intuitive visual inspection experience.',
    challenge:
      'Critical dosage, storage, and classification details on medicine packaging are frequently overlooked or misunderstood by everyday consumers.',
    solution:
      'Designed an interactive packaging checker paired with step-by-step plain-language explanations for blister packs, bottles, and sachets.',
    highlights: [
      'Interactive packaging type & label explorer',
      'Step-by-step dosage and safety breakdown',
      'High-clarity visual hierarchy tailored for rapid scanning',
      'Responsive layout engineered for mobile pharmacy lookups',
    ],
    outcomeMetric: 'Clear 3-step visual verification flow reducing label confusion',
    imageSrc: '/assets/aistudio/project-ruang-obat_19292e26.webp',
  },
  {
    id: 'kalarma-village',
    title: 'Kalarma Village',
    category: 'Gamified Web Experience',
    impact:
      'Custom interactive web RPG showcasing advanced front-end architecture, state persistence, and engaging tactile UX.',
    imageAlt: 'Kalarma Village interactive web RPG interface screenshot',
    clientType: 'Interactive Brand & Edutainment',
    timeline: 'Custom Interactive Build',
    recommendedPackage: 'custom-app-deck',
    overview:
      'Kalarma Village demonstrates how rich browser-based interactivity and clean component state architecture can deliver memorable storytelling without heavy downloads.',
    challenge:
      'Browser-based interactive experiences often feel sluggish or cluttered when balancing world exploration with quest logs and inventory UI.',
    solution:
      'Built a cohesive custom React state engine with crisp HUD panels, responsive keyboard/mouse controls, and lightweight asset rendering.',
    highlights: [
      'Custom modular RPG state & quest progression engine',
      'Crisp HUD layout preserving 75%+ viewport for world play',
      'Zero-install browser performance with fast initial load',
      'Clean visual direction combining warm illustration and structured UI',
    ],
    outcomeMetric: 'Full interactive web RPG running smoothly directly in the browser',
    imageSrc: '/assets/aistudio/project-kalarma_7583fbc3.webp',
  },
];

export const PACKAGES: PricingPackage[] = [
  {
    id: '48h-landing',
    name: '48-Hour Landing Page',
    price: '$350',
    badge: 'Most Popular',
    description:
      'Built for clinics, solo founders, and product launches that need a fast, credible online presence without months of agency back-and-forth.',
    deliverables: [
      'Single-page high-converting site',
      'Mobile-first React & Tailwind build',
      'AI-assisted copywriting & structure',
      'Deployed live within 48 hours',
    ],
    ctaLabel: 'Book 48-Hour Landing Page',
    turnaround: '48 hours',
  },
  {
    id: 'brand-web-kit',
    name: 'Full Brand & Web Kit',
    price: '$650',
    description:
      'Complete digital foundation pairing a multi-section responsive site with ready-to-publish social media templates and booking flows.',
    deliverables: [
      'Multi-section responsive website',
      '15 custom social media templates',
      'Basic SEO & metadata setup',
      'Booking & contact integration',
    ],
    ctaLabel: 'Book Full Brand & Web Kit',
    turnaround: '5–7 days',
  },
  {
    id: 'custom-app-deck',
    name: 'Custom Interactive App / Pitch Deck',
    price: 'Starting at $450',
    description:
      'Tailored for startups and health innovators needing an interactive web prototype, UI/UX overhaul, or investor-ready deck.',
    deliverables: [
      'Tailored interactive web prototype',
      'UI/UX product redesign',
      'Investor-ready presentation deck',
      'Clean component handover',
    ],
    ctaLabel: 'Request Custom Build',
    turnaround: 'Custom sprint',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do payments work?',
    answer:
      'Simple, low-risk terms: 50% upfront via Wise or PayPal. The remaining 50% is only due after you review and approve the live preview.',
  },
  {
    question: 'Do I get 100% ownership of the code and assets?',
    answer:
      'Yes, absolutely. You receive full source code handover, deployment rights, and complete ownership of all design files and assets upon final sign-off.',
  },
  {
    question: 'How do we communicate across time zones?',
    answer:
      'We operate fully async-friendly via email, WhatsApp, or recorded Loom walkthroughs. No endless status meetings required—just fast, clear progress updates.',
  },
  {
    question: 'What if I need changes after launch?',
    answer:
      'Two fast revision rounds are included within 48 hours of delivery to fine-tune copy, spacing, or links before final handover.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'Share Your Idea',
    description: 'Quick 10-minute brief via email or WhatsApp.',
  },
  {
    number: '02.',
    title: 'Rapid 48h Build',
    description: 'Live preview link sent for your review and feedback.',
  },
  {
    number: '03.',
    title: 'Launch & Handover',
    description: 'Final revisions, deployment, and full ownership.',
  },
];
