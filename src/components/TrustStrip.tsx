import { AnimatedSerpentLogo } from './AnimatedSerpentLogo';

const MARQUEE_ITEMS = [
  'Breatodox Studio',
  'Clinical Pharmacy & PIO',
  '48-Hour Web Sprints',
  'HealthTech Web Apps',
  'Canva & CapCut',
  'Remotion Motion',
  '3-Marketplace Ops',
];

export function TrustStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="overflow-hidden border-b border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#121118] dark:bg-[#16151C] py-3.5 text-[#F0EFEA]">
      <div className="animate-marquee flex items-center gap-8">
        {repeated.map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-8 shrink-0">
            <span className="font-mono text-xs font-medium tracking-widest uppercase text-[#F0EFEA]/90 whitespace-nowrap">
              {item}
            </span>
            <AnimatedSerpentLogo className="h-4 w-4 text-[#B39AE3] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
