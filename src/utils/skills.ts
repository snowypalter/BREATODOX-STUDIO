export type SkillDomain = 'all' | 'pharmacy' | 'web' | 'creative';

export type SkillIconKey =
  | 'pharmacy'
  | 'react'
  | 'tailwind'
  | 'canva'
  | 'capcut'
  | 'remotion'
  | 'marketplace'
  | 'broadcast';

export interface StudioSkill {
  id: string;
  domain: Exclude<SkillDomain, 'all'>;
  domainLabel: string;
  name: string;
  role: string;
  iconKey: SkillIconKey;
  proofTag: string;
  levelLabel: string;
  accentHex: string;
  summary: string;
  highlights: string[];
  actionHref: string;
  actionLabel: string;
}

export const SKILL_DOMAIN_TABS: ReadonlyArray<{ id: SkillDomain; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'pharmacy', label: 'Clinical' },
  { id: 'web', label: 'Web & Motion' },
  { id: 'creative', label: 'Content & Ops' },
];

export const VERIFIED_SKILLS: StudioSkill[] = [
  {
    id: 'clinical-pharmacy',
    domain: 'pharmacy',
    domainLabel: 'Clinical Pharmacy',
    name: 'Dispensing & PIO Care',
    role: 'Rx Prep · Counseling · FIFO/FEFO',
    iconKey: 'pharmacy',
    proofTag: '6 Mo. ATTK',
    levelLabel: 'Clinical Practice',
    accentHex: '#6D4EA6',
    summary:
      'Hands-on Assistant Pharmacist (ATTK) experience at Apotek LakuFarma and internship at Apotek Granada, backed by B.Pharm study at STIKes WDH (2023–2027).',
    highlights: [
      'Prescription dispensing, compounding accuracy, and stock control',
      'Patient Information Services (PIO) & DAGUSIBU safety education',
      'FIFO / FEFO inventory management following BPOM standards',
    ],
    actionHref: '#ethos',
    actionLabel: 'Verify Clinical Credentials',
  },
  {
    id: 'react-typescript',
    domain: 'web',
    domainLabel: 'Web Engineering',
    name: 'React & TypeScript',
    role: 'HealthTech Apps · Clean State',
    iconKey: 'react',
    proofTag: '3 Live Apps',
    levelLabel: 'Core Stack',
    accentHex: '#5B3F90',
    summary:
      'Architecting modular health-tech platforms and interactive web tools—including TENSI CARE, Ruang Obat, and Kalarma Village—with zero template bloat.',
    highlights: [
      '6+ interactive hypertension modules inside TENSI CARE',
      'Structured medication label verification flows in Ruang Obat',
      'Full clean TypeScript source ownership delivered in 48h sprints',
    ],
    actionHref: '#work',
    actionLabel: 'Inspect Web Case Studies',
  },
  {
    id: 'tailwind-ui',
    domain: 'web',
    domainLabel: 'UI Systems',
    name: 'Tailwind CSS & Web UI',
    role: 'Responsive Grids · Dual Theme',
    iconKey: 'tailwind',
    proofTag: '48h Sprint',
    levelLabel: 'Core Stack',
    accentHex: '#6D4EA6',
    summary:
      'Crafting high-contrast Alabaster and Obsidian editorial interfaces designed specifically for mobile-first clinic visitors and patient clarity.',
    highlights: [
      'Accessible typography pairing Playfair Display with Plus Jakarta Sans',
      'Zero-split-brain light & dark surface hierarchy across viewports',
      'Rapid responsive layouts engineered from brief to live preview',
    ],
    actionHref: '#pricing',
    actionLabel: 'View 48h Web Packages',
  },
  {
    id: 'canva-design',
    domain: 'creative',
    domainLabel: 'Visual Design',
    name: 'Canva Creative Suite',
    role: 'Carousels · Brand Systems',
    iconKey: 'canva',
    proofTag: '99+ Posts',
    levelLabel: 'Daily Craft',
    accentHex: '#7E5DC0',
    summary:
      'Designed 99+ consistent Instagram health-education carousels for @lakufarma alongside editorial poster compositions for @breatodox_.',
    highlights: [
      '99+ educational Instagram feeds published at Apotek LakuFarma',
      '15 ready-to-publish custom templates bundled in Brand & Web Kits',
      'Medical literacy translated into clean, scannable visual cards',
    ],
    actionHref: '#identity',
    actionLabel: 'Inspect Social Feeds',
  },
  {
    id: 'capcut-reels',
    domain: 'creative',
    domainLabel: 'Short-Form Video',
    name: 'CapCut Video Editing',
    role: 'TikTok Reels · Pacing & Hooks',
    iconKey: 'capcut',
    proofTag: '74.9K Views',
    levelLabel: 'Daily Craft',
    accentHex: '#4B3678',
    summary:
      'Scripting, cutting, and captioning high-retention short-form medication explainers on TikTok @lakufarmaa reaching up to 74.9K organic views.',
    highlights: [
      'Organic reach of 55.9K, 65.3K, and 74.9K views without paid ads',
      'Clear kinetic captions tailored for rapid mobile comprehension',
      'End-to-end production from ring-light filming to final export',
    ],
    actionHref: '#identity',
    actionLabel: 'View TikTok Proof',
  },
  {
    id: 'remotion-motion',
    domain: 'web',
    domainLabel: 'Code Motion',
    name: 'Remotion Motion Video',
    role: 'Programmatic Reels · 48kHz SFX',
    iconKey: 'remotion',
    proofTag: '26s Reel',
    levelLabel: 'Production',
    accentHex: '#6D4EA6',
    summary:
      'Building programmatic portfolio showreels in React with Remotion, animated Hygieia serpent crests, orbital particles, and synced 48kHz SFX.',
    highlights: [
      'Frame-accurate motion scenes rendered directly from React code',
      'Layered UI sound cues and QR outro showcase integration',
      'Theme-morph transitions between Alabaster and Obsidian palettes',
    ],
    actionHref: '#identity',
    actionLabel: 'Explore Studio Identity',
  },
  {
    id: 'marketplace-ops',
    domain: 'creative',
    domainLabel: 'E-Commerce',
    name: 'Marketplace Operations',
    role: 'TikTok Shop · Shopee · Tokopedia',
    iconKey: 'marketplace',
    proofTag: '3 Stores',
    levelLabel: 'Active Ops',
    accentHex: '#5B3F90',
    summary:
      'Managing full digital storefront operations across three Indonesian marketplaces—covering product catalogs, promo visuals, and compliance-safe copy.',
    highlights: [
      'Simultaneous catalog ops on TikTok Shop, Shopee, and Tokopedia',
      'Storefront visual merchandising and campaign banner design',
      'Clear OTC usage guidance aligned with pharmacy retail trust',
    ],
    actionHref: '#contact',
    actionLabel: 'Discuss Store & Web Needs',
  },
  {
    id: 'live-broadcast',
    domain: 'pharmacy',
    domainLabel: 'Communication',
    name: 'Live Host & Leadership',
    role: 'Winfield BSD · Class President',
    iconKey: 'broadcast',
    proofTag: 'Live Host',
    levelLabel: 'Public Speaking',
    accentHex: '#7E5DC0',
    summary:
      'Seasoned on-camera presenter as Property Live Streaming Host at Winfield BSD, B.Pharm Class President, and author of 31 visual essays on @breatodox_.',
    highlights: [
      'Live property broadcast hosting at Winfield BSD (PT Analis Properti)',
      'Elected Class President for S1 Farmasi at STIKes WDH',
      '31 medical-literature & creative direction posts at @breatodox_',
    ],
    actionHref: '#identity',
    actionLabel: 'See Creative Archive',
  },
];

export function filterSkillsByDomain(
  skills: readonly StudioSkill[],
  domain: SkillDomain
): StudioSkill[] {
  if (domain === 'all') {
    return [...skills];
  }
  return skills.filter((skill) => skill.domain === domain);
}

export function getDomainCount(skills: readonly StudioSkill[], domain: SkillDomain): number {
  return filterSkillsByDomain(skills, domain).length;
}

export function resolveActiveSkill(
  visibleSkills: readonly StudioSkill[],
  selectedId: string
): StudioSkill | undefined {
  return visibleSkills.find((item) => item.id === selectedId) ?? visibleSkills[0];
}
