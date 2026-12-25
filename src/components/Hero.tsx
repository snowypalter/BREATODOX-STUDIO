import { ArrowRight } from 'lucide-react';
import { CARTOON_ASSETS, STUDIO_CONTACT } from '../data/studioData';
import { AnimatedSerpentLogo } from './AnimatedSerpentLogo';

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] transition-colors">
      {/* Subtle Ambient Purple/Lavender Atmospheric Aura */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-[28rem] w-[28rem] rounded-full bg-[#B39AE3]/20 dark:bg-[#6D4EA6]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-16 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typography & Direct Actions */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="font-mono text-xs font-medium tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">
              {STUDIO_CONTACT.founder} <span aria-hidden="true">·</span> 2 Slots Open This Week <span aria-hidden="true">·</span> GMT+7
            </p>

            <h1 className="font-display text-balance-heading mt-4 text-[clamp(2.5rem,4.5vw,4.15rem)] font-extrabold leading-[1.06] tracking-tight text-[#121118] dark:text-[#F0EFEA]">
              Clinical precision meets <span className="italic text-[#6D4EA6] dark:text-[#B39AE3]">modern web craft.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#4E4A5C] dark:text-[#C8C3D6] sm:text-lg">
              I combine clinical pharmacy clarity, character-driven illustration, and rapid React engineering to build fast, high-converting websites and interactive web apps in 48 hours.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#pricing"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#6D4EA6] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5B3F90] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Pricing &amp; Packages</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#work"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[rgba(18,17,24,0.18)] dark:border-[rgba(240,239,234,0.22)] bg-white dark:bg-[#16151C] px-6 py-3 text-sm font-semibold text-[#121118] dark:text-[#F0EFEA] hover:border-[#6D4EA6] dark:hover:border-[#B39AE3] hover:bg-[#B39AE3]/10 transition-colors whitespace-nowrap shrink-0"
              >
                Explore Selected Work
              </a>
            </div>
          </div>

          {/* Right Column: Frameless Animated Cartoon Character Cutout + Kinetic Serpent Emblem */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            <div className="relative flex w-full max-w-[480px] items-center justify-center py-2">
              {/* Soft Radial Backdrop Glow (No box or border frame) */}
              <div
                className="pointer-events-none absolute inset-6 rounded-full bg-radial from-[#B39AE3]/35 via-[#6D4EA6]/10 to-transparent dark:from-[#6D4EA6]/35 dark:via-[#B39AE3]/10 blur-2xl"
                aria-hidden="true"
              />

              {/* Animated Pharmacy Serpent & Orbital Ring Emblem Behind Character */}
              <AnimatedSerpentLogo
                size="lg"
                className="pointer-events-none absolute inset-0 m-auto h-[92%] w-[92%] text-[#6D4EA6] dark:text-[#B39AE3]"
              />

              {/* Frameless Cartoon Character Cutout (Zero Border, Zero Card Box) */}
              <img
                src={CARTOON_ASSETS.heroCutout}
                alt="Illustrated cartoon character of Nur Abdullah Kholiq in a clinical pharmacist coat and glasses"
                referrerPolicy="no-referrer"
                className="relative z-10 w-full max-w-[430px] object-contain animate-float-slow drop-shadow-[0_24px_38px_rgba(109,78,166,0.26)] dark:drop-shadow-[0_24px_42px_rgba(179,154,227,0.24)] select-none"
              />
            </div>
          </div>
        </div>

        {/* Full-Width Key Delivery Bar Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] pt-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-xl font-bold tabular-nums text-[#121118] dark:text-[#F0EFEA]">
              48-Hour Sprints
            </p>
            <p className="mt-1 text-sm text-[#4E4A5C] dark:text-[#C8C3D6]">
              From 10-minute brief to live preview link without agency bloat.
            </p>
          </div>
          <div>
            <p className="font-display text-xl font-bold tabular-nums text-[#121118] dark:text-[#F0EFEA]">
              100% Source Ownership
            </p>
            <p className="mt-1 text-sm text-[#4E4A5C] dark:text-[#C8C3D6]">
              Clean React, TypeScript, and Tailwind CSS codebase handed over in full.
            </p>
          </div>
          <div>
            <p className="font-display text-xl font-bold tabular-nums text-[#121118] dark:text-[#F0EFEA]">
              50/50 Preview Terms
            </p>
            <p className="mt-1 text-sm text-[#4E4A5C] dark:text-[#C8C3D6]">
              Final balance only due after you review and approve the live build.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
