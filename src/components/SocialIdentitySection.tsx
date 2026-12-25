import { ExternalLink, Instagram, Play, X } from 'lucide-react';
import { useState } from 'react';
import { CARTOON_ASSETS, SOCIAL_PROOFS, SocialFeedProof } from '../data/studioData';
import { AnimatedSerpentLogo } from './AnimatedSerpentLogo';

const BRAND_PALETTE = [
  { name: 'Alabaster Canvas', hex: '#F0EFEA', textDark: true },
  { name: 'Editorial Purple', hex: '#6D4EA6', textDark: false },
  { name: 'Soft Lavender', hex: '#B39AE3', textDark: true },
  { name: 'Charcoal Ink', hex: '#121118', textDark: false },
  { name: 'Obsidian Surface', hex: '#0C0C10', textDark: false },
];

export function SocialIdentitySection() {
  const [selectedProof, setSelectedProof] = useState<SocialFeedProof | null>(null);

  return (
    <section
      id="identity"
      className="scroll-mt-20 border-b border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118] transition-colors"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        {/* Part 1: Many Feeds, One Eye (Real Uploaded Social Media Proofs) */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">
              Social &amp; Content Systems
            </p>
            <h2 className="font-display text-balance-heading mt-2 text-3xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA] sm:text-4xl">
              Many feeds, <span className="italic text-[#6D4EA6] dark:text-[#B39AE3]">one eye.</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
              From clinical pharmacy education on Instagram and TikTok to visual essays and photography journals—each channel maintains a distinct voice and sharp editorial rhythm.
            </p>
          </div>
          <p className="font-mono text-xs text-[#4E4A5C] dark:text-[#C8C3D6]">
            Click any feed card to inspect full proof
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SOCIAL_PROOFS.map((proof) => (
            <article
              key={proof.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] transition-all duration-200 hover:border-[#6D4EA6] dark:hover:border-[#B39AE3]"
            >
              <button
                type="button"
                onClick={() => setSelectedProof(proof)}
                aria-label={`Inspect ${proof.handle} ${proof.platform} proof`}
                className="relative aspect-[3/4] w-full overflow-hidden bg-[#16151C] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D4EA6]"
              >
                <img
                  src={proof.imageSrc}
                  alt={proof.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <span className="font-mono text-xs font-semibold">{proof.handle}</span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#B39AE3]">
                    {proof.platform === 'Instagram' ? (
                      <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{proof.platform}</span>
                  </span>
                </div>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <p className="font-display text-lg font-bold tabular-nums text-[#121118] dark:text-[#F0EFEA]">
                  {proof.metric}
                </p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
                  {proof.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[rgba(18,17,24,0.08)] dark:border-[rgba(240,239,234,0.1)] pt-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProof(proof)}
                    className="text-xs font-semibold text-[#6D4EA6] dark:text-[#B39AE3] hover:underline underline-offset-4"
                  >
                    Expand Preview
                  </button>
                  <a
                    href={proof.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#4E4A5C] dark:text-[#C8C3D6] hover:text-[#121118] dark:hover:text-[#F0EFEA]"
                  >
                    <span>Visit</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Part 2: Building My Brand — Identity System, Editorial Collage & Color Swatches */}
        <div className="mt-16 grid grid-cols-1 items-stretch gap-8 border-t border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] pt-16 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] p-7 sm:p-9 lg:col-span-6">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">
                Brand Architecture
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA] sm:text-3xl">
                Building a distinctive <span className="italic text-[#6D4EA6] dark:text-[#B39AE3]">visual mark.</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
                Inspired by classic apothecary typography and high-contrast editorial monographs—pairing Playfair Display italics with geometric sans clarity and animated pharmaceutical serpent motifs.
              </p>
            </div>

            {/* Brand Mark + Typography Specimen */}
            <div className="mt-8 flex items-center gap-5 rounded-xl border border-[rgba(18,17,24,0.1)] dark:border-[rgba(240,239,234,0.12)] bg-white dark:bg-[#16151C] p-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#121118] text-[#B39AE3]">
                <AnimatedSerpentLogo className="h-10 w-10" />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-[#121118] dark:text-[#F0EFEA]">
                  Breatodox <span className="italic text-[#6D4EA6] dark:text-[#B39AE3]">Studio</span>
                </p>
                <p className="font-mono mt-1 text-xs text-[#4E4A5C] dark:text-[#C8C3D6]">
                  Playfair Display · Plus Jakarta Sans · JetBrains Mono
                </p>
              </div>
            </div>

            {/* Color Palette Swatch Strip */}
            <div className="mt-6">
              <p className="font-mono mb-3 text-xs text-[#4E4A5C] dark:text-[#C8C3D6]">
                Studio Color System (Alabaster ↔ Obsidian)
              </p>
              <div className="grid grid-cols-5 gap-2">
                {BRAND_PALETTE.map((swatch) => (
                  <div key={swatch.hex} className="flex flex-col">
                    <div
                      className="h-14 rounded-xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.16)]"
                      style={{ backgroundColor: swatch.hex }}
                      title={`${swatch.name} (${swatch.hex})`}
                    />
                    <span className="font-mono mt-1.5 text-[11px] font-medium text-[#121118] dark:text-[#F0EFEA]">
                      {swatch.hex}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Illustrated Apothecary Editorial + Visual Archive Collage */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
            <div className="group flex flex-col overflow-hidden rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10]">
              <div className="relative flex-1 overflow-hidden">
                <img
                  src={CARTOON_ASSETS.apothecaryEditorial}
                  alt="Editorial mortar, amber apothecary bottle, and eucalyptus leaves with soft lavender mist"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full min-h-[240px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="font-display text-base font-bold text-[#121118] dark:text-[#F0EFEA]">
                  Apothecary Aesthetic
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
                  Clinical clarity blended with warm tactile composition and soft lavender atmosphere.
                </p>
              </div>
            </div>

            <div className="group flex flex-col overflow-hidden rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10]">
              <div className="relative flex-1 overflow-hidden">
                <img
                  src={CARTOON_ASSETS.repoCollage}
                  alt="Visual design archive collage showing editorial typography posters and creative works"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full min-h-[240px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="font-display text-base font-bold text-[#121118] dark:text-[#F0EFEA]">
                  Visual Essay Archive
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
                  Editorial layouts, typography experiments, and narrative design posters from the studio archive.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Social Proof Preview */}
      {selectedProof && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="social-proof-modal-title"
          onClick={() => setSelectedProof(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[rgba(240,239,234,0.18)] bg-[#121118] p-6 text-[#F0EFEA] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[rgba(240,239,234,0.12)] pb-4">
              <div>
                <p className="font-mono text-xs text-[#B39AE3]">
                  {selectedProof.platform} <span aria-hidden="true">·</span> {selectedProof.metric}
                </p>
                <h3 id="social-proof-modal-title" className="font-display mt-1 text-xl font-bold">
                  {selectedProof.handle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProof(null)}
                aria-label="Close social proof preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="my-5 flex max-h-[60vh] items-center justify-center overflow-hidden rounded-xl bg-black">
              <img
                src={selectedProof.imageSrc}
                alt={selectedProof.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-auto object-contain"
              />
            </div>

            <p className="text-sm leading-relaxed text-[#C8C3D6]">{selectedProof.description}</p>

            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProof(null)}
                className="min-h-[40px] rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold hover:bg-white/10 transition-colors"
              >
                Close
              </button>
              <a
                href={selectedProof.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#6D4EA6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5B3F90] transition-colors"
              >
                <span>Open {selectedProof.platform}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
