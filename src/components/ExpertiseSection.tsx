import {useEffect, useState} from 'react';
import {ArrowUpRight, CheckCircle2, X} from 'lucide-react';
import {EXPERTISE_ITEMS, ExpertiseCategory, ExpertiseItem} from '../data/portfolioData';

const FILTER_TABS: {id: ExpertiseCategory; label: string}[] = [
  {id: 'all', label: 'Semua Keahlian'},
  {id: 'administrasi', label: 'Administrasi & Humas'},
  {id: 'tari', label: 'Tari & Koreografi'},
];

export function ExpertiseSection() {
  const [activeFilter, setActiveFilter] = useState<ExpertiseCategory>('all');
  const [selectedItem, setSelectedItem] = useState<ExpertiseItem | null>(null);

  const filteredItems =
    activeFilter === 'all'
      ? EXPERTISE_ITEMS
      : EXPERTISE_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section id="keahlian" className="bg-[#FFFDFD] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header + interactive segmented filter */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#BE185D] sm:text-sm">
              01. Kompetensi &amp; Keahlian Inti
            </p>
            <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-[#1F1519] [text-wrap:balance]">
              Ketelitian Tata Kelola Bertemu Ekspresi Koreografi
            </h2>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter kategori keahlian"
            className="inline-flex w-full overflow-x-auto rounded-xl border border-[#EEDCE3] bg-[#FAF5F7] p-1 sm:w-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[40px] flex-1 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 sm:flex-initial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] ${
                    isActive
                      ? 'bg-[#BE185D] text-white'
                      : 'text-[#5E4A53] hover:text-[#1F1519]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 3-column expertise grid (no card-inside-card nesting) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group flex min-w-0 flex-col justify-between rounded-2xl border border-[#EEDCE3] bg-white p-6 text-left transition-all duration-150 hover:border-[#BE185D]/50 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#6B5660] tabular-nums">
                  <span className="font-semibold text-[#BE185D]">{item.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.categoryLabel}</span>
                </div>

                <h3 className="mt-4 font-editorial text-2xl font-semibold leading-snug text-[#1F1519] transition-colors duration-150 group-hover:text-[#BE185D]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.65] text-[#5E4A53]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#F4E6EC] pt-4 text-xs font-semibold text-[#BE185D]">
                <span>Lihat rincian keahlian</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1519]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="expertise-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-[#EEDCE3] bg-[#FFFDFD] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#9D174D]">
                <span>{selectedItem.number}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedItem.categoryLabel}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Tutup detail keahlian"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#EEDCE3] text-[#3D2B33] transition-colors hover:bg-[#FDF2F6] hover:text-[#BE185D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3
              id="expertise-modal-title"
              className="mt-4 font-editorial text-2xl font-semibold leading-snug text-[#1F1519] sm:text-3xl"
            >
              {selectedItem.title}
            </h3>

            <p className="mt-4 text-sm leading-[1.7] text-[#4F3D45] sm:text-[15px]">
              {selectedItem.details}
            </p>

            <div className="mt-6 border-t border-[#F0DCE3] pt-5">
              <p className="text-xs font-semibold tracking-wide text-[#9D174D]">
                Poin Utama Kompetensi
              </p>
              <ul className="mt-3 space-y-2.5">
                {selectedItem.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#3D2B33]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#BE185D]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
