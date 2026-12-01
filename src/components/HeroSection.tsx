import {ArrowDownRight, ArrowUpRight} from 'lucide-react';
import {HERO_HIGHLIGHTS, PROFILE_DATA} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

export function HeroSection() {
  return (
    <section id="profil" className="relative overflow-hidden bg-[#FFFDFD] pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Two-column editorial split with equal-height alignment on desktop */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#9D174D] sm:text-sm">
              <span>Humas &amp; Komunikasi Digital</span>
              <span aria-hidden="true" className="text-[#D8B4C2]">
                ·
              </span>
              <span>Universitas Negeri Jakarta</span>
            </div>

            <h1 className="max-w-2xl text-[clamp(2.25rem,4.4vw,3.85rem)] font-semibold leading-[1.08] tracking-tight text-[#1F1519] [text-wrap:balance]">
              Halo, perkenalkan saya{' '}
              <span className="italic text-[#BE185D]">{PROFILE_DATA.fullName}</span>.
            </h1>

            <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.7] text-[#4F3D45] sm:text-base">
              {PROFILE_DATA.heroBio}
            </p>

            {/* Primary & secondary CTA pair */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#BE185D] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9D174D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2"
              >
                <span>Terhubung di LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#keahlian"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E7CDD7] bg-white px-5 py-2.5 text-sm font-semibold text-[#3D2B33] transition-colors duration-150 hover:border-[#BE185D]/40 hover:bg-[#FDF2F6] hover:text-[#9D174D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2"
              >
                <span>Jelajahi Keahlian</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Editorial portrait container */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-[#EEDCE3] bg-[#FDF2F6] sm:min-h-[420px] lg:min-h-[460px]">
              <ResilientImage
                src={PROFILE_DATA.heroImage}
                alt={PROFILE_DATA.heroImageAlt}
                fallbackTitle={PROFILE_DATA.fullName}
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#23171C]/80 via-[#23171C]/30 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-[#FCE7F3]">
                  {PROFILE_DATA.role}
                </p>
                <p className="mt-0.5 font-editorial text-xl font-semibold text-white">
                  Tata Kelola Profesional &amp; Seni Tari
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 3-column highlight strip below the hero split */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-[#F0DCE3] rounded-2xl border border-[#EEDCE3] bg-[#FAF5F7] md:mt-14 md:grid-cols-3 md:divide-x md:divide-y-0">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.number} className="min-w-0 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[#9D174D] tabular-nums">
                <span>{item.number}</span>
                <span aria-hidden="true" className="text-[#D8B4C2]">
                  ·
                </span>
                <span className="text-[#6B5660]">{item.label}</span>
              </div>
              <p className="mt-2 font-editorial text-xl font-semibold leading-snug text-[#1F1519] sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5E4A53] sm:text-sm">
                {item.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle animated editorial ribbon */}
      <div className="mt-12 border-y border-[#F2DCE4] bg-[#FDF2F6]/70 py-3 overflow-hidden" aria-hidden="true">
        <div className="editorial-marquee items-center gap-8 text-xs font-medium tracking-wide text-[#9D174D]/85 sm:text-sm">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              <span>humas dan komunikasi digital unj</span>
              <span>·</span>
              <span>juara 1 lks bidang otkp</span>
              <span>·</span>
              <span>surat resmi dan dokumen administrasi</span>
              <span>·</span>
              <span>latihan koreografi dan pertunjukan dance</span>
              <span>·</span>
              <span>kolaborasi panggung kreatif</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
