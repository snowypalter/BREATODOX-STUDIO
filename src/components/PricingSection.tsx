import { ArrowRight, Check, X } from 'lucide-react';
import { PACKAGES, PackageId } from '../data/studioData';

interface PricingSectionProps {
  selectedPackage: PackageId;
  onSelectPackage: (packageId: PackageId) => void;
}

export function PricingSection({ selectedPackage, onSelectPackage }: PricingSectionProps) {
  return (
    <section id="pricing" className="scroll-mt-20 border-b border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] transition-colors">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">Services &amp; Pricing</p>
            <h2 className="font-display text-balance-heading mt-2 text-3xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA] sm:text-4xl">
              Clear packages built for speed and clinical clarity.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
              Transparent flat-rate scopes with zero hidden retainers—pick the sprint that fits your launch stage.
            </p>
          </div>
          <p className="text-sm font-mono text-[#4E4A5C] dark:text-[#C8C3D6]">
            Turnaround · 48h to 7 days
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const isPopular = Boolean(pkg.badge);
            const isSelected = selectedPackage === pkg.id;

            return (
              <article
                key={pkg.id}
                className={`flex flex-col rounded-2xl border p-7 sm:p-8 transition-all duration-200 ${
                  isPopular
                    ? 'border-[#6D4EA6] dark:border-[#B39AE3] bg-white dark:bg-[#16151C] shadow-lg ring-1 ring-[#6D4EA6]/20 dark:ring-[#B39AE3]/20'
                    : 'border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118]'
                }`}
              >
                <div className="flex min-h-[28px] items-center justify-between gap-3">
                  <span className="text-xs font-mono text-[#4E4A5C] dark:text-[#C8C3D6]">
                    Delivery · {pkg.turnaround}
                  </span>
                  {pkg.badge && (
                    <span className="rounded-md bg-[#6D4EA6] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white whitespace-nowrap">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA]">
                  {pkg.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-bold tracking-tight tabular-nums text-[#121118] dark:text-[#F0EFEA] sm:text-4xl">
                    {pkg.price}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">{pkg.description}</p>

                <ul className="mt-6 flex-1 space-y-3 border-t border-[rgba(18,17,24,0.1)] dark:border-[rgba(240,239,234,0.1)] pt-6">
                  {pkg.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#121118] dark:text-[#F0EFEA]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6D4EA6] dark:text-[#B39AE3]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.id)}
                    className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D4EA6] ${
                      isPopular
                        ? 'bg-[#6D4EA6] text-white hover:bg-[#5B3F90]'
                        : isSelected
                          ? 'border border-[#6D4EA6] bg-[#B39AE3]/10 text-[#6D4EA6] dark:text-[#B39AE3]'
                          : 'border border-[rgba(18,17,24,0.15)] dark:border-[rgba(240,239,234,0.2)] bg-white dark:bg-[#0C0C10] text-[#121118] dark:text-[#F0EFEA] hover:border-[#6D4EA6] dark:hover:border-[#B39AE3] hover:bg-[#B39AE3]/10'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Risk Reversal / Guarantee Bar */}
        <div className="mt-8 rounded-xl border border-[#6D4EA6]/30 dark:border-[#B39AE3]/30 bg-white dark:bg-[#16151C] p-6 text-center shadow-xs">
          <p className="text-sm font-medium text-[#121118] dark:text-[#F0EFEA]">
            <strong className="font-semibold text-[#6D4EA6] dark:text-[#B39AE3]">Simple, low-risk terms:</strong> 50% upfront via Wise or PayPal. The remaining 50% is only due after you review and approve the live preview.
          </p>
        </div>

        {/* What's Included vs Not Included Box */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118] p-6">
            <h4 className="font-display flex items-center gap-2 text-base font-bold text-[#121118] dark:text-[#F0EFEA]">
              <Check className="h-5 w-5 text-[#6D4EA6] dark:text-[#B39AE3]" aria-hidden="true" />
              <span>What&apos;s Included</span>
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4E4A5C] dark:text-[#C8C3D6]">
              <li className="flex items-center gap-2">· Responsive mobile-first React &amp; Tailwind code</li>
              <li className="flex items-center gap-2">· 2 fast revision rounds within 48h of delivery</li>
              <li className="flex items-center gap-2">· Live production deployment handover</li>
              <li className="flex items-center gap-2">· 100% code and asset ownership</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118] p-6">
            <h4 className="font-display flex items-center gap-2 text-base font-bold text-[#121118] dark:text-[#F0EFEA]">
              <X className="h-5 w-5 text-red-500" aria-hidden="true" />
              <span>Not Included</span>
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4E4A5C] dark:text-[#C8C3D6]">
              <li className="flex items-center gap-2">· Custom domain registry purchase fee ($10–$15/yr)</li>
              <li className="flex items-center gap-2">· Ongoing third-party database or server hosting fees</li>
              <li className="flex items-center gap-2">· Physical print material production</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
