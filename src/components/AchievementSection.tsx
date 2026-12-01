import {Award} from 'lucide-react';
import {ACHIEVEMENT_DATA} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

export function AchievementSection() {
  return (
    <section id="prestasi" className="border-y border-[#F2DCE4] bg-[#FAF5F7] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Visual Proof */}
          <div className="min-w-0 lg:col-span-5">
            <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#EEDCE3] bg-white sm:min-h-[360px]">
              <ResilientImage
                src={ACHIEVEMENT_DATA.image}
                alt={ACHIEVEMENT_DATA.imageAlt}
                fallbackTitle={ACHIEVEMENT_DATA.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right column: Narrative & Evidence */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#BE185D] sm:text-sm">
              <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>02. {ACHIEVEMENT_DATA.kicker}</span>
            </div>

            <h2 className="mt-3 text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.12] tracking-tight text-[#1F1519] [text-wrap:balance]">
              {ACHIEVEMENT_DATA.title}
            </h2>
            <p className="mt-1.5 text-sm font-semibold text-[#9D174D] sm:text-base">
              {ACHIEVEMENT_DATA.subtitle}
            </p>

            <p className="mt-5 max-w-[65ch] text-[15px] leading-[1.7] text-[#4F3D45]">
              {ACHIEVEMENT_DATA.description}
            </p>
            <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.7] text-[#4F3D45]">
              {ACHIEVEMENT_DATA.reflection}
            </p>

            {/* Hairline-separated pillars (whitespace & dividers instead of nested cards) */}
            <div className="mt-8 grid grid-cols-1 divide-y divide-[#EAD4DC] border-t border-[#EAD4DC] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {ACHIEVEMENT_DATA.pillars.map((pillar) => (
                <div key={pillar.label} className="py-4 sm:px-4 sm:first:pl-0 sm:last:pr-0">
                  <p className="text-xs font-semibold text-[#1F1519]">{pillar.label}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5E4A53]">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
