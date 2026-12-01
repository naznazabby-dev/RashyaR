import {useState} from 'react';
import {ArrowUpRight, Check, Copy} from 'lucide-react';
import {PROFILE_DATA} from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.linkedinUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="kontak" className="border-t border-[#F2DCE4] bg-[#FAF5F7] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 rounded-2xl border border-[#EEDCE3] bg-white p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-[#BE185D] sm:text-sm">
              04. Jejaring &amp; Kolaborasi
            </p>
            <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#1F1519] [text-wrap:balance]">
              Terbuka untuk Peluang Humas, Administrasi, dan Pertunjukan Tari
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#5E4A53]">
              Mari terhubung melalui LinkedIn untuk berdiskusi seputar kolaborasi komunikasi digital, dukungan tata kelola surat dan dokumen resmi, maupun proyek pertunjukan dance.
            </p>
            <p className="mt-3 text-xs font-medium text-[#6B5660]">
              {PROFILE_DATA.linkedinHandle}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:shrink-0">
            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#BE185D] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9D174D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2"
            >
              <span>Buka Profil LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E7CDD7] bg-[#FFFDFD] px-4 py-2.5 text-sm font-semibold text-[#3D2B33] transition-colors duration-150 hover:border-[#BE185D]/40 hover:bg-[#FDF2F6] hover:text-[#9D174D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#BE185D]" aria-hidden="true" />
                  <span className="text-[#9D174D]">Tautan Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Salin Tautan</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
