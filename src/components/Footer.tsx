import {PROFILE_DATA} from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#F2DCE4] bg-[#FFFDFD] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-[#6B5660] sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-[#23171C]">© 2026 {PROFILE_DATA.fullName}</span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE_DATA.role}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-medium">
          <a href="#profil" className="transition-colors hover:text-[#BE185D]">
            Profil
          </a>
          <a href="#keahlian" className="transition-colors hover:text-[#BE185D]">
            Keahlian
          </a>
          <a href="#prestasi" className="transition-colors hover:text-[#BE185D]">
            Prestasi
          </a>
          <a href="#pengalaman" className="transition-colors hover:text-[#BE185D]">
            Pengalaman
          </a>
          <a
            href={PROFILE_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#BE185D] transition-colors hover:text-[#9D174D]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
