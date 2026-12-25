import { ExternalLink } from 'lucide-react';
import { CARTOON_ASSETS, STUDIO_CONTACT } from '../data/studioData';

export function EthosSection() {
  return (
    <section
      id="ethos"
      className="scroll-mt-20 border-b border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118] transition-colors"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Cartoon Pharmacist Holding Apothecary Bottle */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10]">
              <img
                src={CARTOON_ASSETS.pharmacistBottle}
                alt="Illustrated cartoon pharmacist Nur Abdullah Kholiq holding an amber apothecary bottle"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right: Manifesto */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">
              Studio Ethos
            </p>
            <h2 className="font-display text-balance-heading mt-3 text-3xl font-extrabold tracking-tight text-[#121118] dark:text-[#F0EFEA] sm:text-5xl">
              Beyond Yesterday&apos;s <span className="italic text-[#6D4EA6] dark:text-[#B39AE3]">Limit</span>
            </h2>

            <div className="mt-8 rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] p-7 sm:p-10">
              <blockquote className="font-display text-lg font-medium leading-[1.75] text-[#121118] dark:text-[#F0EFEA] sm:text-xl">
                &ldquo;I started Breatodox Studio with one simple rule: never settle for average. Every website, interface, and illustration I ship is a deliberate challenge to surpass my previous work. When you hire me, you&apos;re not getting a recycled template—you&apos;re getting a builder obsessed with pushing precision, speed, and craft further on every sprint.&rdquo;
              </blockquote>

              <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[rgba(18,17,24,0.1)] dark:border-[rgba(240,239,234,0.12)] pt-6 sm:flex-row sm:items-center">
                <div>
                  <p className="font-display font-bold text-[#121118] dark:text-[#F0EFEA]">
                    {STUDIO_CONTACT.founder}
                  </p>
                  <p className="text-xs text-[#4E4A5C] dark:text-[#C8C3D6]">
                    {STUDIO_CONTACT.role} <span aria-hidden="true">·</span> {STUDIO_CONTACT.brandName}
                  </p>
                </div>

                <a
                  href={STUDIO_CONTACT.credentialsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#6D4EA6] dark:text-[#B39AE3] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>Verify Academic &amp; Portfolio Credentials</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
