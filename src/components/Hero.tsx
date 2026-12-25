import { ArrowRight } from 'lucide-react';
import { type MouseEvent, useState } from 'react';
import { CARTOON_ASSETS, STUDIO_CONTACT } from '../data/studioData';
import { AnimatedSerpentLogo } from './AnimatedSerpentLogo';

const FLOATING_MOTES = [
  { top: '12%', left: '14%', size: 'h-2.5 w-2.5', color: 'bg-[#B39AE3]', anim: 'animate-particle-a', delay: '0s' },
  { top: '20%', right: '11%', size: 'h-2 w-2', color: 'bg-[#6D4EA6] dark:bg-[#B39AE3]', anim: 'animate-particle-b', delay: '0.8s' },
  { top: '48%', left: '6%', size: 'h-1.5 w-1.5', color: 'bg-[#6D4EA6] dark:bg-[#B39AE3]', anim: 'animate-particle-b', delay: '1.6s' },
  { top: '56%', right: '7%', size: 'h-3 w-3', color: 'bg-[#B39AE3]/80', anim: 'animate-particle-a', delay: '0.4s' },
  { bottom: '18%', left: '16%', size: 'h-2 w-2', color: 'bg-[#B39AE3]', anim: 'animate-particle-a', delay: '1.2s' },
  { bottom: '14%', right: '16%', size: 'h-2 w-2', color: 'bg-[#6D4EA6] dark:bg-[#B39AE3]', anim: 'animate-particle-b', delay: '2.1s' },
] as const;

export function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0, hovered: false });

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-relY * 8).toFixed(2)),
      y: Number((relX * 8).toFixed(2)),
      hovered: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0, hovered: false });
  };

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

          {/* Right Column: Interactive Frameless Cartoon Character Cutout + Floating Motes + Serpent Crest */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            <div
              data-testid="hero-avatar-stage"
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
              className="group relative flex w-full max-w-[490px] items-center justify-center py-3 cursor-default"
            >
              {/* Soft Breathing Radial Backdrop Glow (No card frame) */}
              <div
                className={`pointer-events-none absolute inset-6 rounded-full bg-radial from-[#B39AE3]/40 via-[#6D4EA6]/12 to-transparent dark:from-[#6D4EA6]/40 dark:via-[#B39AE3]/12 blur-2xl animate-aura-pulse transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  tilt.hovered ? 'scale-110' : 'scale-100'
                }`}
                aria-hidden="true"
              />

              {/* Animated Floating Particle Motes */}
              <div
                className="pointer-events-none absolute inset-0 z-20"
                style={{
                  transform: `translate3d(${tilt.y * 1.4}px, ${-tilt.x * 1.4}px, 0)`,
                  transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                aria-hidden="true"
              >
                {FLOATING_MOTES.map((mote, index) => (
                  <span
                    key={index}
                    style={{
                      top: 'top' in mote ? mote.top : undefined,
                      bottom: 'bottom' in mote ? mote.bottom : undefined,
                      left: 'left' in mote ? mote.left : undefined,
                      right: 'right' in mote ? mote.right : undefined,
                      animationDelay: mote.delay,
                    }}
                    className={`absolute rounded-full ${mote.size} ${mote.color} ${mote.anim} blur-[0.4px] transition-opacity duration-300`}
                  />
                ))}
                {/* Subtle Plus/Star Spark Motes */}
                <svg
                  viewBox="0 0 16 16"
                  className="animate-particle-b absolute top-[30%] left-[12%] h-3.5 w-3.5 text-[#6D4EA6] dark:text-[#B39AE3]"
                  style={{ animationDelay: '0.5s' }}
                  fill="currentColor"
                >
                  <path d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4Z" />
                </svg>
                <svg
                  viewBox="0 0 16 16"
                  className="animate-particle-a absolute top-[26%] right-[16%] h-3 w-3 text-[#B39AE3]"
                  style={{ animationDelay: '1.7s' }}
                  fill="currentColor"
                >
                  <path d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4Z" />
                </svg>
              </div>

              {/* Animated Pharmacy Serpent & Orbital Ring Emblem Behind Character (counter-parallax) */}
              <div
                className="pointer-events-none absolute inset-0 m-auto flex h-[95%] w-[95%] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: `translate3d(${-tilt.y * 0.9}px, ${tilt.x * 0.9}px, 0) scale(${tilt.hovered ? 1.05 : 1})`,
                }}
                aria-hidden="true"
              >
                <AnimatedSerpentLogo
                  size="lg"
                  className="h-full w-full text-[#6D4EA6] dark:text-[#B39AE3] opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>

              {/* Frameless Cartoon Character Cutout with 3D Hover Tilt & Smooth Lift */}
              <div
                className="relative z-10 flex w-full justify-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${tilt.hovered ? -8 : 0}px) scale(${tilt.hovered ? 1.035 : 1})`,
                }}
              >
                <img
                  src={CARTOON_ASSETS.heroCutout}
                  alt="Illustrated cartoon character of Nur Abdullah Kholiq in a clinical pharmacist coat and glasses"
                  referrerPolicy="no-referrer"
                  className="w-full max-w-[430px] object-contain animate-float-slow drop-shadow-[0_24px_38px_rgba(109,78,166,0.26)] group-hover:drop-shadow-[0_32px_48px_rgba(109,78,166,0.38)] dark:drop-shadow-[0_24px_42px_rgba(179,154,227,0.24)] dark:group-hover:drop-shadow-[0_32px_52px_rgba(179,154,227,0.38)] transition-all duration-500 select-none"
                />
              </div>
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
