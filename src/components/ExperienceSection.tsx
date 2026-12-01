import {useEffect, useState} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {EXPERIENCE_ITEMS, ExperienceItem} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

export function ExperienceSection() {
  const [activeExperience, setActiveExperience] = useState<ExperienceItem | null>(null);

  useEffect(() => {
    if (!activeExperience) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveExperience(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeExperience]);

  const featured = EXPERIENCE_ITEMS[0];
  const secondary = EXPERIENCE_ITEMS[1];
  const tertiary = EXPERIENCE_ITEMS[2];

  return (
    <section id="pengalaman" className="bg-[#FFFDFD] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#BE185D] sm:text-sm">
            03. Pengalaman &amp; Kolaborasi Panggung
          </p>
          <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-[#1F1519] [text-wrap:balance]">
            Menari, Berlatih Koreografi, dan Berkarya Bersama Tim
          </h2>
          <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.7] text-[#5E4A53]">
            Rangkaian pengalaman tampil dalam berbagai kegiatan serta kolaborasi kreatif dalam pertunjukan dance yang membentuk kedisiplinan, kepekaan komunikasi, dan kerja sama tim.
          </p>
        </div>

        {/* Media-first Bento layout */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured wide card */}
          <button
            type="button"
            onClick={() => setActiveExperience(featured)}
            className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#EEDCE3] bg-white text-left transition-all duration-150 hover:border-[#BE185D]/50 lg:col-span-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#FDF2F6]">
              {featured.image && (
                <ResilientImage
                  src={featured.image}
                  alt={featured.imageAlt || featured.title}
                  fallbackTitle={featured.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              )}
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B5660]">
                  <span className="font-semibold text-[#BE185D] tabular-nums">{featured.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.context}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.yearLabel}</span>
                </div>
                <h3 className="mt-3 font-editorial text-2xl font-semibold leading-snug text-[#1F1519] transition-colors group-hover:text-[#BE185D] sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#5E4A53]">
                  {featured.shortDescription}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#BE185D]">
                <span>Baca cerita pengalaman</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </div>
          </button>

          {/* Right stack: Card 2 (Photo) + Card 3 (Editorial Typographic Card) */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            <button
              type="button"
              onClick={() => setActiveExperience(secondary)}
              className="group flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-[#EEDCE3] bg-white text-left transition-all duration-150 hover:border-[#BE185D]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#23171C]">
                {secondary.image && (
                  <ResilientImage
                    src={secondary.image}
                    alt={secondary.imageAlt || secondary.title}
                    fallbackTitle={secondary.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B5660]">
                    <span className="font-semibold text-[#BE185D] tabular-nums">{secondary.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{secondary.yearLabel}</span>
                  </div>
                  <h3 className="mt-2.5 font-editorial text-2xl font-semibold leading-snug text-[#1F1519] transition-colors group-hover:text-[#BE185D]">
                    {secondary.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-[#5E4A53]">
                    {secondary.shortDescription}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#BE185D]">
                  <span>Detail penampilan</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveExperience(tertiary)}
              className="group flex min-w-0 flex-col justify-between rounded-2xl border border-[#EEDCE3] bg-[#FDF2F6] p-6 text-left transition-all duration-150 hover:border-[#BE185D]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#831843]">
                  <span className="font-semibold tabular-nums">{tertiary.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{tertiary.context}</span>
                </div>
                <h3 className="mt-2.5 font-editorial text-2xl font-semibold leading-snug text-[#1F1519] transition-colors group-hover:text-[#BE185D]">
                  {tertiary.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#4F3D45]">
                  {tertiary.shortDescription}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#BE185D]">
                <span>Pelajari selengkapnya</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Lightbox Modal */}
      {activeExperience && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1519]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="experience-modal-title"
          onClick={() => setActiveExperience(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#EEDCE3] bg-[#FFFDFD]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveExperience(null)}
              aria-label="Tutup pratinjau pengalaman"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#EEDCE3] bg-white/95 text-[#23171C] transition-colors hover:bg-[#FDF2F6] hover:text-[#BE185D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D]"
            >
              <X className="h-4 w-4" />
            </button>

            {activeExperience.image && (
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#FDF2F6]">
                <ResilientImage
                  src={activeExperience.image}
                  alt={activeExperience.imageAlt || activeExperience.title}
                  fallbackTitle={activeExperience.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#9D174D]">
                <span>{activeExperience.context}</span>
                <span aria-hidden="true">·</span>
                <span>{activeExperience.role}</span>
              </div>

              <h3
                id="experience-modal-title"
                className="mt-3 font-editorial text-2xl font-semibold leading-snug text-[#1F1519] sm:text-3xl"
              >
                {activeExperience.title}
              </h3>

              <p className="mt-4 text-sm leading-[1.75] text-[#4F3D45] sm:text-[15px]">
                {activeExperience.fullDescription}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
