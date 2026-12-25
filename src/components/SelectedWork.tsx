import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, ProjectCaseStudy, STUDIO_PILLARS } from '../data/studioData';

interface SelectedWorkProps {
  onSelectCaseStudy: (project: ProjectCaseStudy) => void;
}

type WorkFilter = 'all' | 'apps' | 'pillars';

export function SelectedWork({ onSelectCaseStudy }: SelectedWorkProps) {
  const [filter, setFilter] = useState<WorkFilter>('all');

  const showApps = filter === 'all' || filter === 'apps';
  const showPillars = filter === 'all' || filter === 'pillars';

  return (
    <section
      id="work"
      className="scroll-mt-20 border-b border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] transition-colors"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">
              Selected Work &amp; Studio Craft
            </p>
            <h2 className="font-display text-balance-heading mt-2 text-3xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA] sm:text-4xl">
              Proof of craft across clinical tools, web apps, and visual systems.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
              Every deliverable pairs clean information architecture with illustrated clarity and fast React engineering.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter portfolio work"
            className="inline-flex items-center gap-1 rounded-xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118] p-1 self-start md:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All Work' },
                { id: 'apps', label: 'Web Apps (3)' },
                { id: 'pillars', label: 'Design Pillars (4)' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#6D4EA6] text-white'
                      : 'text-[#4E4A5C] dark:text-[#C8C3D6] hover:text-[#121118] dark:hover:text-[#F0EFEA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Flagship Interactive Web App Cards */}
        {showApps && (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118] transition-all duration-200 hover:border-[#6D4EA6] dark:hover:border-[#B39AE3]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#16151C]">
                  <img
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#6D4EA6] dark:text-[#B39AE3]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.timeline}</span>
                  </div>

                  <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
                    {project.impact}
                  </p>

                  <div className="mt-6 border-t border-[rgba(18,17,24,0.08)] dark:border-[rgba(240,239,234,0.1)] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy(project)}
                      aria-label={`View Case Study for ${project.title}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#6D4EA6] dark:text-[#B39AE3] hover:text-[#121118] dark:hover:text-[#F0EFEA] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D4EA6] rounded"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* 4 Illustrated Studio Craft Pillars (Using All 4 Flashcard Cartoon Assets) */}
        {showPillars && (
          <div className={showApps ? 'mt-14 pt-12 border-t border-[rgba(18,17,24,0.1)] dark:border-[rgba(240,239,234,0.1)]' : 'mt-12'}>
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs font-medium tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">
                  Four Core Disciplines
                </p>
                <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA]">
                  How clinical rigor and cartoon illustration shape every project.
                </h3>
              </div>
              <p className="text-xs font-mono text-[#4E4A5C] dark:text-[#C8C3D6]">
                4 Studio Craft Pillars
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STUDIO_PILLARS.map((pillar, index) => (
                <article
                  key={pillar.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118] transition-all duration-200 hover:border-[#6D4EA6] dark:hover:border-[#B39AE3]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#16151C]">
                    <img
                      src={pillar.imageSrc}
                      alt={pillar.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-[11px] text-[#6D4EA6] dark:text-[#B39AE3]">
                      0{index + 1}. {pillar.category}
                    </p>
                    <h4 className="font-display mt-2 text-lg font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA]">
                      {pillar.title}
                    </h4>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
