export type ExpertiseCategory = 'all' | 'administrasi' | 'tari';

export interface ExpertiseItem {
  id: string;
  number: string;
  category: Exclude<ExpertiseCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  details: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  number: string;
  context: string;
  yearLabel: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  role: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export const PROFILE_DATA = {
  fullName: 'Rashya Ramadhani',
  greeting: 'Halo, perkenalkan saya Rashya Ramadhani.',
  role: 'Mahasiswa Humas dan Komunikasi Digital UNJ',
  university: 'Universitas Negeri Jakarta',
  program: 'Hubungan Masyarakat dan Komunikasi Digital',
  linkedinUrl: 'https://www.linkedin.com/in/rashya-ramadhani-63704b423/',
  linkedinHandle: 'linkedin.com/in/rashya-ramadhani-63704b423/',
  heroBio:
    'Mahasiswa Humas dan Komunikasi Digital UNJ yang menggabungkan ketelitian tata kelola administrasi perkantoran dengan kepekaan kreatif dalam seni tari dan kolaborasi pertunjukan dance.',
  heroImage: '/src/assets/images/hero_rashya_editorial_1796129158866.jpg',
  heroImageAlt: 'Potret editorial Rashya Ramadhani mengenakan blazer pink bernuansa profesional dan elegan',
};

export const HERO_HIGHLIGHTS = [
  {
    number: '01',
    label: 'Prestasi Nasional',
    value: 'Juara 1 LKS Bidang OTKP',
    sublabel: 'Otomatisasi & Tata Kelola Perkantoran',
  },
  {
    number: '02',
    label: 'Pendidikan Tinggi',
    value: 'Humas & Komunikasi Digital',
    sublabel: 'Universitas Negeri Jakarta (UNJ)',
  },
  {
    number: '03',
    label: 'Seni Pertunjukan',
    value: 'Penari & Koreografi Dance',
    sublabel: 'Tampil & Berkolaborasi di Panggung',
  },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'surat-administrasi',
    number: '01.',
    category: 'administrasi',
    categoryLabel: 'Administrasi & Humas',
    title: 'Menyusun dan Mengelola Surat Resmi serta Dokumen Administrasi',
    summary:
      'Terampil menyusun korespondensi formal, menata dokumen administrasi, serta mengelola arsip secara rapi, terstruktur, dan tepat waktu.',
    details:
      'Berbekal latar belakang Otomatisasi dan Tata Kelola Perkantoran (OTKP) serta studi Humas dan Komunikasi Digital di UNJ, saya terbiasa menyusun surat resmi kelembagaan, surat undangan, memo internal, notulensi, dan dokumen administrasi dengan bahasa Indonesia yang baku dan tata letak yang presisi.',
    highlights: [
      'Penyusunan surat resmi & korespondensi eksternal',
      'Pengelolaan arsip dokumen fisik & digital yang sistematis',
      'Komunikasi tertulis formal sesuai kaidah kehumasan',
    ],
  },
  {
    id: 'tampil-menari',
    number: '02.',
    category: 'tari',
    categoryLabel: 'Seni Tari',
    title: 'Memiliki Pengalaman Tampil Menari dalam Berbagai Kesempatan',
    summary:
      'Berpengalaman tampil membawakan tari pada acara formal, seremonial, kegiatan komunitas, hingga panggung pertunjukan publik.',
    details:
      'Setiap kesempatan tampil di atas panggung melatih ketenangan diri, kepekaan musikal, dan kemampuan berkomunikasi secara visual dengan audiens. Saya menjaga kualitas ekspresi, gestur, serta kesiapan artistik sebelum dan selama acara berlangsung.',
    highlights: [
      'Penguasaan panggung pada acara resmi & kegiatan publik',
      'Adaptasi cepat terhadap tata panggung dan musik pengiring',
      'Pembawaan ekspresif, elegan, dan komunikatif',
    ],
  },
  {
    id: 'koreografi-dance',
    number: '03.',
    category: 'tari',
    categoryLabel: 'Koreografi & Tim',
    title: 'Terbiasa Berlatih Koreografi dan Tampil dalam Pertunjukan Dance',
    summary:
      'Disiplin mengikuti proses latihan koreografi, menyelaraskan pola lantai, serta membangun kekompakan bersama tim dalam pertunjukan dance.',
    details:
      'Saya terbiasa menjalani rutinitas latihan koreografi secara teratur mulai dari pemanasan teknik, sinkronisasi tempo dan formasi, hingga gladi bersih menjelang pertunjukan dance. Kerja sama tim yang solid menjadi kunci keberhasilan setiap penampilan.',
    highlights: [
      'Latihan koreografi terstruktur & konsisten',
      'Sinkronisasi formasi, tempo, dan dinamika kelompok',
      'Kolaborasi kreatif bersama sesama penari dan pengarah acara',
    ],
  },
];

export const ACHIEVEMENT_DATA = {
  kicker: 'Prestasi Unggulan · Kompetensi Keahlian',
  title: 'Juara 1 LKS Bidang OTKP',
  subtitle: 'Otomatisasi dan Tata Kelola Perkantoran',
  description:
    'Meraih peringkat pertama pada Lomba Kompetensi Siswa (LKS) bidang Otomatisasi dan Tata Kelola Perkantoran menjadi bukti nyata ketelitian, kecepatan kerja, serta penguasaan standar tata kelola perkantoran modern.',
  reflection:
    'Kompetensi OTKP ini terus menjadi fondasi kuat dalam perkuliahan saya di program studi Humas dan Komunikasi Digital UNJ—terutama saat menyusun dokumen komunikasi resmi, mengelola administrasi kegiatan, dan menjaga etika profesional.',
  image: '/src/assets/images/otkp_editorial_desk_1796129159516.jpg',
  imageAlt: 'Dokumen korespondensi resmi, map linen merah muda, dan pena tertata rapi di meja kerja',
  pillars: [
    {
      label: 'Korespondensi Resmi',
      detail: 'Menyusun surat dinas dan naskah administrasi dengan struktur rapi serta ejaan yang tepat.',
    },
    {
      label: 'Tata Kelola Arsip',
      detail: 'Mengklasifikasikan dan menyimpan dokumen penting secara teratur agar mudah ditelusuri.',
    },
    {
      label: 'Ketelitian & Etika Kerja',
      detail: 'Menjaga akurasi data, ketepatan waktu, dan standar komunikasi profesional di lingkungan kerja.',
    },
  ],
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'pertunjukan-dance-kolaborasi',
    number: '01.',
    context: 'Seni Pertunjukan · Kolaborasi Panggung',
    yearLabel: 'Tari & Koreografi',
    title: 'Pengalaman Tampil dan Berkolaborasi dalam Pertunjukan Dance',
    shortDescription:
      'Berkolaborasi bersama tim penari mulai dari proses latihan koreografi, penyusunan formasi, hingga tampil menyatu di atas panggung pertunjukan dance.',
    fullDescription:
      'Dalam setiap proyek pertunjukan dance, saya aktif berkolaborasi bersama rekan penari dan tim produksi. Prosesnya mencakup latihan koreografi secara intensif, menyamakan rasa ritme dan transisi formasi, serta menjaga kekompakan energi saat tampil di hadapan penonton.',
    role: 'Penari & Kolaborator Koreografi',
    image: '/src/assets/images/dance_collaboration_rehearsal_1796129159892.jpg',
    imageAlt: 'Tim penari berlatih koreografi bersama di studio tari yang terang',
    featured: true,
  },
  {
    id: 'tampil-berbagai-kegiatan',
    number: '02.',
    context: 'Kegiatan Acara · Penampilan Publik',
    yearLabel: 'Berbagai Kesempatan',
    title: 'Pengalaman Tampil Menari dalam Berbagai Kegiatan',
    shortDescription:
      'Dipercaya mengisi penampilan tari pada beragam kegiatan, baik acara seremonial, kegiatan kreatif, maupun panggung apresiasi seni.',
    fullDescription:
      'Pengalaman tampil dalam berbagai kegiatan melatih fleksibilitas saya untuk menyesuaikan konsep tarian dengan karakter acara—mulai dari suasana formal hingga pertunjukan seni yang ekspresif dan dinamis.',
    role: 'Penampil Seni Tari',
    image: '/src/assets/images/dance_stage_performance_1796129160376.jpg',
    imageAlt: 'Penari tampil anggun di panggung teater dengan pencahayaan bernuansa pink lembut',
  },
  {
    id: 'humas-administrasi-unjuk-kerja',
    number: '03.',
    context: 'UNJ · Tata Kelola & Komunikasi',
    yearLabel: 'Humas & OTKP',
    title: 'Sinergi Humas Digital dan Administrasi Terstruktur',
    shortDescription:
      'Memadukan kemampuan komunikasi publik sebagai mahasiswa Humas dan Komunikasi Digital UNJ dengan ketertiban penyusunan surat resmi dan dokumentasi acara.',
    fullDescription:
      'Sebagai mahasiswa Hubungan Masyarakat dan Komunikasi Digital di Universitas Negeri Jakarta, saya mempraktikkan komunikasi yang strategis sekaligus tertib secara administratif—mulai dari perancangan surat resmi, pengarsipan dokumen kegiatan, hingga koordinasi tim yang komunikatif.',
    role: 'Mahasiswa Humas & Komunikasi Digital',
  },
];
