import {useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {PROFILE_DATA} from '../data/portfolioData';

const NAV_LINKS = [
  {href: '#profil', label: 'Profil'},
  {href: '#keahlian', label: 'Keahlian'},
  {href: '#prestasi', label: 'Prestasi'},
  {href: '#pengalaman', label: 'Pengalaman'},
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F2DCE4] bg-[#FFFDFD]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element text wordmark */}
        <a
          href="#profil"
          className="font-editorial text-xl font-semibold tracking-tight text-[#23171C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2 rounded-sm sm:text-2xl"
        >
          {PROFILE_DATA.fullName}
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E4A53]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#BE185D] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#BE185D] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={PROFILE_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#BE185D] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#9D174D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#EAD4DC] text-[#23171C] transition-colors duration-150 hover:bg-[#FDF2F6] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Menu navigasi seluler"
          className="border-t border-[#F2DCE4] bg-[#FFFDFD] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#3D2B33] transition-colors duration-150 hover:bg-[#FDF2F6] hover:text-[#BE185D] whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#BE185D] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9D174D] whitespace-nowrap"
            >
              <span>Kunjungi LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
