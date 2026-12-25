import { PROCESS_STEPS } from '../data/studioData';

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-20 border-b border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118] transition-colors">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">Simple 3-Step Process</p>
          <h2 className="font-display text-balance-heading mt-2 text-3xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA] sm:text-4xl">
            From brief to live website without weeks of meetings.
          </h2>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] p-7 sm:p-8"
            >
              <span className="font-display text-2xl font-bold tabular-nums text-[#6D4EA6] dark:text-[#B39AE3]">
                {step.number}
              </span>
              <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
