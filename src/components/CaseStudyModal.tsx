import { ArrowRight, Check, X } from 'lucide-react';
import { useEffect } from 'react';
import { PackageId, ProjectCaseStudy } from '../data/studioData';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onBookSimilar: (packageId: PackageId) => void;
}

export function CaseStudyModal({ project, onClose, onBookSimilar }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#121118] p-6 sm:p-8 text-[#121118] dark:text-[#F0EFEA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">
              {project.category} <span aria-hidden="true">·</span> {project.clientType}
            </p>
            <h3
              id="case-study-modal-title"
              className="font-display mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#16151C] text-[#121118] dark:text-[#F0EFEA] hover:bg-[#B39AE3]/10 hover:text-[#6D4EA6] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Real Uploaded Screenshot Preview inside Modal */}
        <div className="mt-6 overflow-hidden rounded-xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-black shadow-lg">
          <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.1)] bg-[#16151C] px-4 py-2 text-xs font-mono text-gray-400">
            <span>{project.id}.app / case-study</span>
            <span className="text-[#B39AE3]">Verified Build Preview</span>
          </div>
          <div className="relative aspect-[16/9] w-full">
            <img
              src={project.imageSrc}
              alt={project.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-6 space-y-6">
          <div className="rounded-xl border border-[#6D4EA6]/30 dark:border-[#B39AE3]/30 bg-white dark:bg-[#16151C] px-5 py-4 shadow-xs">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">Outcome Metric</p>
            <p className="mt-1 text-sm font-semibold text-[#121118] dark:text-[#F0EFEA]">{project.outcomeMetric}</p>
          </div>

          <p className="text-base leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">{project.overview}</p>

          <div className="grid grid-cols-1 gap-6 border-t border-[rgba(18,17,24,0.1)] dark:border-[rgba(240,239,234,0.1)] pt-6 sm:grid-cols-2">
            <div>
              <h4 className="font-display text-sm font-bold text-[#121118] dark:text-[#F0EFEA]">The Challenge</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">{project.challenge}</p>
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-[#121118] dark:text-[#F0EFEA]">The Solution</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">{project.solution}</p>
            </div>
          </div>

          <div className="border-t border-[rgba(18,17,24,0.1)] dark:border-[rgba(240,239,234,0.1)] pt-6">
            <h4 className="font-display text-sm font-bold text-[#121118] dark:text-[#F0EFEA]">Key Deliverables</h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#4E4A5C] dark:text-[#C8C3D6]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6D4EA6] dark:text-[#B39AE3]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(18,17,24,0.1)] dark:border-[rgba(240,239,234,0.1)] pt-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#16151C] px-5 py-2.5 text-sm font-semibold text-[#121118] dark:text-[#F0EFEA] hover:bg-[#B39AE3]/10 transition-colors whitespace-nowrap"
          >
            Back to Work
          </button>

          <button
            type="button"
            onClick={() => onBookSimilar(project.recommendedPackage)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#6D4EA6] dark:bg-[#6D4EA6] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#5B3F90] transition-colors whitespace-nowrap shadow-xs"
          >
            <span>Book a Similar Build</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
