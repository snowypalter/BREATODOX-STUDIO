import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Film,
  Layers,
  Mic,
  Palette,
  Pill,
  Scissors,
  ShoppingBag,
} from 'lucide-react';
import { useState } from 'react';
import { CARTOON_ASSETS, STUDIO_CONTACT } from '../data/studioData';
import {
  SKILL_DOMAIN_TABS,
  SkillDomain,
  SkillIconKey,
  VERIFIED_SKILLS,
  filterSkillsByDomain,
  getDomainCount,
  resolveActiveSkill,
} from '../utils/skills';

function SkillIcon({ iconKey }: { iconKey: SkillIconKey }) {
  switch (iconKey) {
    case 'pharmacy':
      return <Pill className="h-5 w-5" aria-hidden="true" />;
    case 'react':
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
    case 'tailwind':
      return <Layers className="h-5 w-5" aria-hidden="true" />;
    case 'canva':
      return <Palette className="h-5 w-5" aria-hidden="true" />;
    case 'capcut':
      return <Scissors className="h-5 w-5" aria-hidden="true" />;
    case 'remotion':
      return <Film className="h-5 w-5" aria-hidden="true" />;
    case 'marketplace':
      return <ShoppingBag className="h-5 w-5" aria-hidden="true" />;
    case 'broadcast':
      return <Mic className="h-5 w-5" aria-hidden="true" />;
  }
}

export function SkillsToolsSection() {
  const [activeDomain, setActiveDomain] = useState<SkillDomain>('all');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(VERIFIED_SKILLS[0].id);

  const visibleSkills = filterSkillsByDomain(VERIFIED_SKILLS, activeDomain);
  const activeSkill = resolveActiveSkill(visibleSkills, selectedSkillId);

  const handleDomainChange = (domain: SkillDomain) => {
    setActiveDomain(domain);
    const nextVisible = filterSkillsByDomain(VERIFIED_SKILLS, domain);
    const resolved = resolveActiveSkill(nextVisible, selectedSkillId);
    if (resolved) {
      setSelectedSkillId(resolved.id);
    }
  };

  return (
    <section
      id="tools"
      className="scroll-mt-20 border-b border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] transition-colors"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        {/* Top Row: "Hi, I'm Nur Abdullah Kholiq" Cartoon Identity Card + Verified Profile */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118] p-7 sm:p-9 lg:col-span-7">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">
                About the Builder
              </p>
              <h2 className="font-display text-balance-heading mt-2 text-3xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA] sm:text-4xl">
                Hi, I&apos;m <span className="italic text-[#6D4EA6] dark:text-[#B39AE3]">Nur Abdullah Kholiq.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
                Clinical Pharmacy undergraduate (STIKes WDH) combining hands-on pharmacy practice (ATTK), Canva &amp; CapCut visual production for Apotek LakuFarma, live property hosting at Winfield BSD, and interactive health-tech web engineering.
              </p>
            </div>

            {/* Clean Unboxed Metadata Grid */}
            <dl className="mt-8 grid grid-cols-1 gap-5 border-t border-[rgba(18,17,24,0.1)] dark:border-[rgba(240,239,234,0.12)] pt-6 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#4E4A5C] dark:text-[#C8C3D6]">
                  Primary Roles
                </dt>
                <dd className="mt-1 font-semibold text-[#121118] dark:text-[#F0EFEA]">
                  ATTK · Web Builder · Live Host
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#4E4A5C] dark:text-[#C8C3D6]">
                  Education
                </dt>
                <dd className="mt-1 font-semibold text-[#121118] dark:text-[#F0EFEA]">
                  S1 Farmasi Klinis · STIKes WDH <span className="whitespace-nowrap">(2023–2027)</span>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#4E4A5C] dark:text-[#C8C3D6]">
                  Core Stack
                </dt>
                <dd className="mt-1 font-semibold text-[#121118] dark:text-[#F0EFEA]">
                  Dispensing · React · Canva · CapCut
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#4E4A5C] dark:text-[#C8C3D6]">
                  Base &amp; Availability
                </dt>
                <dd className="mt-1 font-semibold text-[#6D4EA6] dark:text-[#B39AE3]">
                  Tangerang Selatan <span aria-hidden="true">·</span> Remote GMT+7
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Cartoon Character Scene + Avatar */}
          <div className="group relative overflow-hidden rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#121118] lg:col-span-5">
            <img
              src={CARTOON_ASSETS.directorPortrait}
              alt="Illustrated cartoon portrait of Nur Abdullah Kholiq seated in a dark studio"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="h-full min-h-[290px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3.5 text-white">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={CARTOON_ASSETS.cartoonAvatar}
                  alt="Cartoon character icon of Nur Abdullah Kholiq wearing glasses"
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 shrink-0 rounded-xl border border-[#B39AE3]/50 object-cover"
                />
                <div className="min-w-0">
                  <p className="font-display text-base font-bold truncate">{STUDIO_CONTACT.brandName}</p>
                  <p className="font-mono text-xs text-[#B39AE3] truncate">
                    Pharmacy · Web · Visual Story
                  </p>
                </div>
              </div>
              <a
                href={STUDIO_CONTACT.credentialsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open full academic and work credentials"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-[#6D4EA6] hover:border-[#B39AE3] transition-colors"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Row: Verified Skills + Tools Showcase with Domain Filter & Proof Spotlight */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">
                Verified Skills &amp; Toolset
              </p>
              <h3 className="font-display text-balance-heading mt-1.5 text-2xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA] sm:text-3xl">
                Clinical precision, web code &amp; everyday creator tools.
              </h3>
            </div>

            {/* Interactive Domain Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter verified skills by discipline"
              className="flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118] p-1 self-start lg:self-auto shrink-0"
            >
              {SKILL_DOMAIN_TABS.map((tab) => {
                const isSelected = activeDomain === tab.id;
                const count = getDomainCount(VERIFIED_SKILLS, tab.id);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleDomainChange(tab.id)}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#6D4EA6] text-white'
                        : 'text-[#4E4A5C] dark:text-[#C8C3D6] hover:text-[#121118] dark:hover:text-[#F0EFEA]'
                    }`}
                  >
                    {tab.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 8-Card Verified Skill Grid */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleSkills.map((skill) => {
              const isSelected = activeSkill?.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedSkillId(skill.id)}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D4EA6] ${
                    isSelected
                      ? 'border-[#6D4EA6] dark:border-[#B39AE3] bg-white dark:bg-[#16151C] ring-1 ring-[#6D4EA6]/25 dark:ring-[#B39AE3]/25'
                      : 'border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118] hover:border-[#6D4EA6]/70 dark:hover:border-[#B39AE3]/70'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-3">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white transition-transform duration-200 group-hover:scale-105"
                      style={{ backgroundColor: skill.accentHex }}
                    >
                      <SkillIcon iconKey={skill.iconKey} />
                    </span>

                    <div className="text-right">
                      <span className="font-mono block text-xs font-semibold tabular-nums text-[#6D4EA6] dark:text-[#B39AE3] whitespace-nowrap">
                        {skill.proofTag}
                      </span>
                      <span className="font-mono mt-0.5 block text-[11px] text-[#4E4A5C] dark:text-[#C8C3D6]">
                        {skill.levelLabel}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="font-mono text-[11px] text-[#4E4A5C] dark:text-[#C8C3D6]">
                      {skill.domainLabel}
                    </p>
                    <h4 className="font-display mt-1 text-base font-bold text-[#121118] dark:text-[#F0EFEA]">
                      {skill.name}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
                      {skill.role}
                    </p>
                  </div>

                  <div className="mt-4 flex w-full items-center justify-between border-t border-[rgba(18,17,24,0.08)] dark:border-[rgba(240,239,234,0.1)] pt-3 text-xs font-semibold">
                    <span
                      className={
                        isSelected
                          ? 'text-[#6D4EA6] dark:text-[#B39AE3]'
                          : 'text-[#4E4A5C] dark:text-[#C8C3D6] group-hover:text-[#121118] dark:group-hover:text-[#F0EFEA]'
                      }
                    >
                      {isSelected ? 'Selected Proof' : 'Inspect Proof'}
                    </span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isSelected
                          ? 'text-[#6D4EA6] dark:text-[#B39AE3]'
                          : 'text-[#4E4A5C] dark:text-[#C8C3D6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Skill Proof Spotlight Drawer */}
          {activeSkill && (
            <div
              aria-live="polite"
              className="mt-6 rounded-2xl border border-[#6D4EA6]/30 dark:border-[#B39AE3]/30 bg-white dark:bg-[#16151C] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#6D4EA6] dark:text-[#B39AE3]">
                    <span>{activeSkill.domainLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSkill.proofTag}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSkill.levelLabel}</span>
                  </div>
                  <h4 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA]">
                    {activeSkill.name}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
                    {activeSkill.summary}
                  </p>
                </div>

                <div className="lg:col-span-6 lg:border-l lg:border-[rgba(18,17,24,0.1)] lg:dark:border-[rgba(240,239,234,0.12)] lg:pl-8">
                  <ul className="space-y-2.5">
                    {activeSkill.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#121118] dark:text-[#F0EFEA]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#6D4EA6] dark:text-[#B39AE3]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5">
                    <a
                      href={activeSkill.actionHref}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#6D4EA6] dark:text-[#B39AE3] hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      <span>{activeSkill.actionLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
