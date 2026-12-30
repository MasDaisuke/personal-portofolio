export type PortfolioCategory =
  | "MRT Jakarta"
  | "Concert"
  | "Street & Rail"
  | "Poster & Graphic"
  | "Automotive"
  | "Graduation"
  | "Podcast & Media"
  | "Editorial Guide";

export interface GalleryImage {
  src: string;
  caption: string;
  aspect?: "portrait" | "landscape" | "square";
}

export interface PortfolioProject {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  category: PortfolioCategory;
  year: string;
  client: string;
  role: string;
  designStyle: string;
  source: "Figma" | "Behance" | "Google Drive" | "Instagram" | "Multi-Platform";
  featured?: boolean;
  coverImage: string;
  gallery: GalleryImage[];
  summary: string;
  story: string;
  deliverables: string[];
  tools: string[];
  palette: string[];
  externalUrl?: string;
  externalLabel?: string;
  initialViews: number;
  initialLikes: number;
}

export interface DisciplineItem {
  id: string;
  index: string;
  profession: string;
  designStyle: string;
  targetCategory: PortfolioCategory;
  tagline: string;
  description: string;
  outputs: string[];
  tools: string[];
  sampleImage: string;
  accent: string;
}

export interface MrtChapter {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  palette: string[];
  photos: GalleryImage[];
}

export interface TimelineItem {
  id: string;
  group: "Experience" | "Organization" | "Education" | "Volunteer & Awards";
  period: string;
  organization: string;
  role: string;
  location?: string;
  highlights: string[];
  badge?: string;
}

export interface SoftwareSkill {
  name: string;
  shortCode: string;
  category: string;
  proficiency: number;
  focus: string;
}

export const PROFILE = {
  fullName: "Rasendriyo Reswara Iriawanto",
  callName: "Riyo",
  handle: "@rasendriyori",
  location: "Surabaya & Jakarta, Indonesia",
  coordinates: "07°15'S 112°45'E",
  availability: "Open for Freelance, Corporate & Creative Collaborations",
  roles: [
    "Photographer",
    "Videographer",
    "Visual Editor",
    "Poster & Graphic Designer",
    "Podcast Producer",
  ],
  bioShort:
    "Photographer, Videographer, Editor & Visual Designer dengan pengalaman lebih dari 6 tahun mengoperasikan kamera dan software kreatif serta 4+ tahun pengalaman industri — mulai dari dokumentasi korporat PT. MRT Jakarta, fotografi konser, hingga desain poster & infografis media perkeretaapian.",
  bioExtended:
    "Setiap frame dan desain menyimpan cerita. Dari dokumentasi editorial infrastruktur publik di PT. MRT Jakarta (Perseroda), atmosfer panggung konser musik, cerita human-interest transportasi rel di Surabaya & Jakarta, hingga produksi podcast kampus IF-CAST dan desain poster visual — saya memadukan ketajaman komposisi, warna, dan storytelling yang adaptif terhadap kebutuhan brand dan tim.",
  metrics: {
    yearsCraft: "6+",
    yearsIndustry: "4+",
    disciplines: "6",
    languages: [
      { code: "ID", name: "Bahasa Indonesia", level: "Native" },
      { code: "EN", name: "English", level: "Professional" },
      { code: "JPN", name: "日本語 (Japanese)", level: "Conversational" },
    ],
  },
  portraits: [
    {
      id: "editorial",
      label: "Editorial Transit",
      role: "Visual Director · MRT Platform",
      src: "/portfolio/profile/riyo-mrt-portrait.jpg",
      exif: "35mm · f/2.0 · 1/250s · ISO 400",
      location: "MRT Jakarta Station",
    },
    {
      id: "corporate",
      label: "Field Corporate",
      role: "Corporate Comm Intern · PT. MRT Jakarta",
      src: "/portfolio/profile/riyo-intern-hardhat.png",
      exif: "50mm · f/2.8 · CP 201 Monas Site",
      location: "Jakarta Pusat, ID",
    },
    {
      id: "producer",
      label: "Studio Producer",
      role: "Specialist Staff Kominfo · HMIF UISI",
      src: "/portfolio/profile/riyo-hmif-uisi.png",
      exif: "85mm · f/1.8 · IF-CAST Studio",
      location: "UISI Gresik, ID",
    },
  ],
  contacts: {
    email: "rasendriyo0408@gmail.com",
    phoneDisplay: "0857-3032-0773",
    whatsappUrl: "https://wa.me/6285730320773",
    instagram: "https://www.instagram.com/rasendriyori/",
    behance: "https://www.behance.net/rasendriyoi",
    linkedin: "https://www.linkedin.com/in/rasendriyori",
    wordpress: "https://myartportofolio.wordpress.com/",
    github: "https://github.com/MasDaisuke",
  },
  instagramHighlights: [
    { label: "Photo Shoot", count: "Editorial & Portrait" },
    { label: "Train Only", count: "KAI & Commuter Line" },
    { label: "Car Spot", count: "IMX & Night JDM" },
    { label: "Concert", count: "Live Stage Lighting" },
    { label: "Hunt", count: "Urban Exploration" },
    { label: "Plane Spotting", count: "Aviation Framing" },
  ],
};

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: "corporate-editorial",
    index: "01",
    profession: "Corporate Editorial Photographer",
    designStyle: "Architectural Blue-Tone & Brand Identity Framing",
    targetCategory: "MRT Jakarta",
    tagline: "Dokumentasi infrastruktur & korporasi berstandar Annual Report",
    description:
      "Menyelaraskan color grading biru korporat, geometri arsitektur stasiun, hingga liputan konstruksi bawah tanah dan sosialisasi publik untuk kebutuhan katalog resmi, Annual Report, dan kanal media sosial PT. MRT Jakarta (Perseroda).",
    outputs: [
      "Annual Report Photo Catalog",
      "Signage & Naming Rights Documentation",
      "Tunneling & Construction Editorial",
      "Official Instagram & Reels Covers",
    ],
    tools: ["Adobe Lightroom Classic", "Adobe Photoshop", "Sony Camera System"],
    sampleImage: "/portfolio/mrt/signage-ratangga-asean.jpg",
    accent: "#0ea5e9",
  },
  {
    id: "concert-stage",
    index: "02",
    profession: "Concert & Live Stage Photographer",
    designStyle: "Atmospheric Low-Light & High-Contrast Stage Drama",
    targetCategory: "Concert",
    tagline: "Menangkap energi musisi, sorotan lampu, dan emosi panggung",
    description:
      "Spesialisasi low-light concert photography dengan kontrol shutter presisi dan pewarnaan sinematik untuk panggung festival, band nasional seperti Geisha, Mahalini, Vierratale on Halufest, hingga Tanjung Perak Jazz Surabaya.",
    outputs: [
      "Live Performance Photo Sets",
      "Artist Stage Portraits & Silhouettes",
      "Festival Highlight Galleries",
      "Social Media Recap Visuals",
    ],
    tools: ["Adobe Lightroom Classic", "Lightroom Mobile", "Adobe Photoshop"],
    sampleImage: "/portfolio/concert/stage-01.jpg",
    accent: "#38bdf8",
  },
  {
    id: "street-rail",
    index: "03",
    profession: "Street & Railway Documentary Visualist",
    designStyle: "Moody Urban Realism & Human-Interest Storytelling",
    targetCategory: "Street & Rail",
    tagline: "Narasi visual ruang kota, komuter, dan perkeretaapian Indonesia",
    description:
      "Eksplorasi visual kawasan stasiun Jakarta dan Surabaya Gubeng (SGU), perjalanan KRL Commuter Line, hingga potret insan perkeretaapian dalam gaya dokumenter urban yang intim dan sinematik.",
    outputs: [
      "Jakarta Station Area Story Series",
      "Railway Hunting SGU Documentary",
      "Urban Night & Rainy Street Frames",
      "Human-Interest Commuter Portraits",
    ],
    tools: ["Adobe Lightroom Classic", "Lightroom Mobile", "Color Grading"],
    sampleImage: "/portfolio/street/urban-06.jpg",
    accent: "#2563eb",
  },
  {
    id: "poster-graphic",
    index: "04",
    profession: "Graphic Designer & Visual Storyteller",
    designStyle: "Bold Editorial Typography, Photo Manipulation & Infographics",
    targetCategory: "Poster & Graphic",
    tagline: "Poster film, olahraga, otomotif, dan sistem infografis media",
    description:
      "Merancang komposisi poster dengan hierarki tipografi tajam dan photo manipulation — dari poster short movie Waras, Nobarday, Toni Kroos, Porsche 911 Turbo, hingga infografis Breaking News GAPEKA 2026 & Diagram Struktur KAI Daop 8 untuk Indo Railway Media.",
    outputs: [
      "Short Movie & Event Posters",
      "Sports & Automotive Key Visuals",
      "Breaking News Social Media Grids",
      "Corporate Organization Diagrams",
    ],
    tools: ["Adobe Photoshop", "Figma", "Canva"],
    sampleImage: "/portfolio/posters/porsche-911.jpg",
    accent: "#60a5fa",
  },
  {
    id: "video-podcast",
    index: "05",
    profession: "Director, Video Editor & Podcast Producer",
    designStyle: "Structured Multi-Cam Production & Pacing Edit",
    targetCategory: "Podcast & Media",
    tagline: "Produksi podcast kampus, video kreatif, dan manajemen tim",
    description:
      "Memimpin produksi sebagai Producer & Editor segmen podcast IF-CAST HMIF UISI, Project Manager di DNS Project, serta meraih Juara 2 Gresik Video Competition oleh Komdigi Gresik 2025.",
    outputs: [
      "IF-CAST 3-Episode College Podcast",
      "Multi-Camera Video Editing",
      "YouTube Thumbnail & Key Art",
      "Competition & Event Production",
    ],
    tools: ["Adobe Premiere Pro", "CapCut", "Figma", "Adobe Photoshop"],
    sampleImage: "/portfolio/podcast/ifcast-ep1.jpg",
    accent: "#0284c7",
  },
  {
    id: "automotive-graduation",
    index: "06",
    profession: "Automotive & Graduation Photographer",
    designStyle: "Dynamic Night Specular & Timeless Editorial Portraiture",
    targetCategory: "Automotive",
    tagline: "Car spotting IMX 2026 & potret wisuda Tap Instory",
    description:
      "Menangkap siluet modifikasi mobil malam hari pada gelaran IMX 2026 dengan pencahayaan tajam serta mengabadikan momen kelulusan elegan melalui brand freelance Tap Instory.",
    outputs: [
      "IMX 2026 Automotive Spotting Sets",
      "Graduation Solo & Family Portraits",
      "Monochrome & Editorial Retouching",
      "Client Delivery Photo Catalogs",
    ],
    tools: ["Adobe Lightroom Classic", "Adobe Photoshop", "Portrait Lighting"],
    sampleImage: "/portfolio/automotive/imx-02.jpg",
    accent: "#3b82f6",
  },
];

export const MRT_CHAPTERS: MrtChapter[] = [
  {
    number: "01",
    title: "Signage & Naming Rights",
    subtitle: "Brand-Aligned Architectural Photography",
    description:
      "Gaya visual diselaraskan penuh dengan identitas warna biru PT. MRT Jakarta — memotret gerbang stasiun, signage indoor/outdoor, TOD Dukuh Atas, hingga armada Ratangga di lintas layang menuju terowongan bawah tanah.",
    palette: ["#00294B", "#0061B1", "#568DB1"],
    photos: [
      {
        src: "/portfolio/mrt/signage-bundaran-hi.jpg",
        caption: "Entrance Gate E — Bundaran HI Bank DKI Jakarta",
        aspect: "portrait",
      },
      {
        src: "/portfolio/mrt/signage-dukuh-atas.jpg",
        caption: "Information Sign — Dukuh Atas Transit Oriented Development",
        aspect: "portrait",
      },
      {
        src: "/portfolio/mrt/signage-ratangga-asean.jpg",
        caption: "Ratangga at ASEAN Headquarters — Elevated to Underground Tunnel",
        aspect: "portrait",
      },
      {
        src: "/portfolio/mrt/signage-haji-nawi.jpg",
        caption: "Platform 1 — Haji Nawi MRT Station",
        aspect: "portrait",
      },
      {
        src: "/portfolio/mrt/signage-fatmawati.jpg",
        caption: "Fatmawati Indomaret MRT Station — Indoor Signage Area",
        aspect: "portrait",
      },
    ],
  },
  {
    number: "02",
    title: "Tunneling Visit CP 201 Monas",
    subtitle: "Underground Infrastructure Documentation",
    description:
      "Kesempatan langka mendokumentasikan progres terowongan MRT Fase 2A proyek CP 201 Monas bersama tim Foscroc — menangkap skala struktur concourse bawah tanah, akses Museum Street, dan terowongan mengarah ke Stasiun Kota.",
    palette: ["#A1B7C4", "#6D7789", "#71524D"],
    photos: [
      {
        src: "/portfolio/mrt/tunnel-monas-gate.jpg",
        caption: "Main Entrance Gate Monas — Direct Monas View from Concourse",
        aspect: "portrait",
      },
      {
        src: "/portfolio/mrt/tunnel-concourse-dev.jpg",
        caption: "Underground Concourse Area in Active Development Stage",
        aspect: "landscape",
      },
      {
        src: "/portfolio/mrt/tunnel-kota-view.jpg",
        caption: "Tunnel Segment Facing Directly Toward Kota MRT Station",
        aspect: "portrait",
      },
      {
        src: "/portfolio/mrt/tunnel-tour.jpg",
        caption: "Guided Site Inspection Tour Across the Concourse Area",
        aspect: "portrait",
      },
    ],
  },
  {
    number: "03",
    title: "Company Socialization Documentation",
    subtitle: "Corporate Secretary & Public Relations Coverage",
    description:
      "Liputan resmi kegiatan sosialisasi perusahaan bersama narasumber Komisi Informasi — merekam alur registrasi, sesi edukasi dan pemaparan pejabat publik, hingga sesi foto bersama dan penyerahan cenderamata.",
    palette: ["#012849", "#3F4D6D", "#89AABB"],
    photos: [
      {
        src: "/portfolio/mrt/socialization-01.jpg",
        caption: "Conducting Educational & Public Information Outreach Activities",
        aspect: "portrait",
      },
      {
        src: "/portfolio/mrt/socialization-02.jpg",
        caption: "Official Group Photo Session — Corporate Socialization Event",
        aspect: "landscape",
      },
    ],
  },
  {
    number: "04",
    title: "Gap Construction Documentation Editorial",
    subtitle: "Urban Corridor & Beautification Reportage",
    description:
      "Dokumentasi editorial pemasangan elemen dekoratif dan banner beautifikasi di koridor proyek MRT sepanjang Jalan Bundaran HI, Jalan M.H. Thamrin, hingga kawasan Patung Kuda Thamrin.",
    palette: ["#0F2038", "#69A5B7", "#9DC5CD"],
    photos: [
      {
        src: "/portfolio/mrt/construction-01.jpg",
        caption: "Staff Installing Corridor Beautification Banners at Bundaran HI",
        aspect: "portrait",
      },
      {
        src: "/portfolio/mrt/construction-02.jpg",
        caption: "Completed Banner Installation Around Bundaran HI Corridor",
        aspect: "portrait",
      },
      {
        src: "/portfolio/mrt/construction-03.jpg",
        caption: "Completed Visual Beautification Along Jalan M.H. Thamrin",
        aspect: "portrait",
      },
    ],
  },
  {
    number: "05",
    title: "Implementation Photo in Social Media",
    subtitle: "Published Official Corporate Digital Assets",
    description:
      "Hasil jepretan pribadi yang terpilih dan dipublikasikan secara resmi pada kanal media sosial PT. MRT Jakarta — mulai dari cover feed Instagram informasi layanan, panduan perpustakaan publik, hingga cover Reels Hari Bahasa Isyarat Internasional 2026.",
    palette: ["#2A426E", "#37587B", "#568DB1"],
    photos: [
      {
        src: "/portfolio/mrt/social-impl-01.jpg",
        caption: 'Official Instagram Cover — "Public Libraries Accessible by MRT"',
        aspect: "portrait",
      },
      {
        src: "/portfolio/mrt/social-impl-02.jpg",
        caption: 'Official Service Information Cover — Fatmawati Indomaret MRT Station',
        aspect: "portrait",
      },
      {
        src: "/portfolio/mrt/social-impl-03.jpg",
        caption: 'Official Instagram Reels Cover — "International Sign Language Day 2026"',
        aspect: "portrait",
      },
    ],
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "mrt-signage-naming-rights",
    code: "PRJ-01",
    title: "MRT Jakarta — Signage & Naming Rights Editorial",
    subtitle: "Corporate Secretary Visual Catalog & Annual Report",
    category: "MRT Jakarta",
    year: "2026",
    client: "PT. MRT Jakarta (Perseroda)",
    role: "Corporate Communication Intern · Photographer",
    designStyle: "Corporate Blue Architecture & Precision Framing",
    source: "Figma",
    featured: true,
    coverImage: "/portfolio/mrt/signage-ratangga-asean.jpg",
    gallery: MRT_CHAPTERS[0].photos,
    summary:
      "Seri fotografi korporat berstandar tinggi untuk katalog resmi dan Annual Report PT. MRT Jakarta dengan color tone biru ikonik.",
    story:
      "Diproduksi selama program Corporate Communication / Corporate Secretary Internship (Agu–Okt 2026). Setiap komposisi menonjolkan keunggulan operasional, wayfinding modern, serta harmoni identitas warna biru MRT Jakarta di stasiun Bundaran HI Bank DKI, Dukuh Atas TOD, ASEAN, Haji Nawi, dan Fatmawati Indomaret.",
    deliverables: [
      "5-Station Corporate Editorial Series",
      "Brand-Blue Color Grading LUT Alignment",
      "Annual Report & Official Catalog Ready Files",
    ],
    tools: ["Adobe Lightroom Classic", "Adobe Photoshop", "Figma"],
    palette: ["#00294B", "#0061B1", "#568DB1"],
    externalUrl:
      "https://www.behance.net/gallery/257152393/Internship-Documentation-Portofolio-Project",
    externalLabel: "Lihat di Behance",
    initialViews: 148,
    initialLikes: 34,
  },
  {
    slug: "mrt-tunneling-cp201-monas",
    code: "PRJ-02",
    title: "MRT Fase 2A — Tunneling Visit CP 201 Monas",
    subtitle: "Underground Construction & Engineering Documentation",
    category: "MRT Jakarta",
    year: "2026",
    client: "PT. MRT Jakarta (Perseroda) · CP 201",
    role: "Field Documentation Photographer",
    designStyle: "Industrial Reportage & Architectural Depth",
    source: "Figma",
    featured: true,
    coverImage: "/portfolio/mrt/tunnel-kota-view.jpg",
    gallery: MRT_CHAPTERS[1].photos,
    summary:
      "Liputan eksklusif kunjungan terowongan bawah tanah proyek CP 201 Monas MRT Jakarta bersama tim Foscroc.",
    story:
      "Mendokumentasikan progres pembangunan struktur concourse bawah tanah Monas, area akses keluar Jalan Museum, serta segmen terowongan yang mengarah langsung ke Stasiun MRT Kota dalam kondisi pencahayaan proyek yang menantang.",
    deliverables: [
      "Underground Tunnel Photo Reportage",
      "Concourse Construction Progress Archive",
      "Corporate Deck Visual Layout",
    ],
    tools: ["Adobe Lightroom Classic", "Adobe Photoshop"],
    palette: ["#0A192F", "#6D7789", "#A1B7C4"],
    externalUrl:
      "https://www.behance.net/gallery/257152393/Internship-Documentation-Portofolio-Project",
    externalLabel: "Lihat di Behance",
    initialViews: 132,
    initialLikes: 29,
  },
  {
    slug: "mrt-social-media-implementation",
    code: "PRJ-03",
    title: "MRT Jakarta — Official Social Media & PR Editorial",
    subtitle: "Published Instagram Covers, Reels & Public Outreach",
    category: "MRT Jakarta",
    year: "2026",
    client: "PT. MRT Jakarta (Perseroda)",
    role: "Photographer & Editorial Documentation",
    designStyle: "Corporate Digital Editorial & Event Reportage",
    source: "Figma",
    featured: true,
    coverImage: "/portfolio/mrt/social-impl-01.jpg",
    gallery: [
      ...MRT_CHAPTERS[4].photos,
      ...MRT_CHAPTERS[2].photos,
      ...MRT_CHAPTERS[3].photos,
    ],
    summary:
      "Implementasi foto asli pada konten resmi Instagram & Reels PT. MRT Jakarta, liputan sosialisasi Komisi Informasi, dan beautifikasi koridor Thamrin.",
    story:
      "Kebanggaan terbesar selama magang adalah melihat hasil foto pribadi dipublikasikan secara langsung di kanal resmi MRT Jakarta — mencakup cover feed 'Public Libraries Accessible by MRT', 'Service Information Fatmawati Indomaret', cover Reels 'International Sign Language Day 2026', serta liputan sosialisasi korporat dan koridor Bundaran HI–Thamrin.",
    deliverables: [
      "Official Instagram Feed & Reels Visual Assets",
      "Public Information Commission Outreach Coverage",
      "Thamrin & Bundaran HI Corridor Documentation",
    ],
    tools: ["Adobe Lightroom Classic", "Adobe Photoshop", "Figma"],
    palette: ["#00294B", "#2A426E", "#69A5B7"],
    externalUrl:
      "https://www.behance.net/gallery/257152393/Internship-Documentation-Portofolio-Project",
    externalLabel: "Lihat di Behance",
    initialViews: 119,
    initialLikes: 26,
  },
  {
    slug: "live-concert-chronicles",
    code: "PRJ-04",
    title: "Live Concert Stage Chronicles",
    subtitle: "Mahalini, Tanjung Perak Jazz & Indonesian Live Stages",
    category: "Concert",
    year: "2024–2026",
    client: "Festivals, Volunteer & Independent Stage Coverage",
    role: "Concert Photographer & Colorist",
    designStyle: "Low-Light Neon Atmosphere & Stage Storytelling",
    source: "Multi-Platform",
    featured: true,
    coverImage: "/portfolio/concert/stage-01.jpg",
    gallery: [
      {
        src: "/portfolio/concert/stage-01.jpg",
        caption: "Atmospheric Haze & Dual-Tone Stage Spotlight Performance",
        aspect: "landscape",
      },
      {
        src: "/portfolio/concert/stage-05.jpg",
        caption: "Backlit Stage Silhouette Under Cyan Beam Lights",
        aspect: "landscape",
      },
      {
        src: "/portfolio/concert/stage-04.jpg",
        caption: "Full-Stage Wide Visuals & Wing Emblem Pyro Lighting",
        aspect: "landscape",
      },
      {
        src: "/portfolio/concert/stage-02.jpg",
        caption: "Crowd-Level Perspective — Live Acoustic Stage Energy",
        aspect: "landscape",
      },
      {
        src: "/portfolio/concert/stage-03.jpg",
        caption: "Cyan Spotlight Vocalist Silhouette Frame",
        aspect: "portrait",
      },
      {
        src: "/portfolio/concert/stage-06.jpg",
        caption: "Deep Blue Concert Stage — Emotional Vocal Close-Up",
        aspect: "portrait",
      },
      {
        src: "/portfolio/concert/stage-07.jpg",
        caption: "Warm Sunset Rim Light — Live Vocalist Portrait",
        aspect: "portrait",
      },
      {
        src: "/portfolio/concert/stage-08.jpg",
        caption: "Golden Hour Outdoor Festival Performance",
        aspect: "portrait",
      },
    ],
    summary:
      "Koleksi fotografi panggung musik hidup — menangkap dramatisasi cahaya, siluet musisi, dan energi penonton di berbagai panggung Surabaya & Jakarta.",
    story:
      "Fotografi konser menuntut insting sepersekian detik di bawah perubahan lampu panggung yang ekstrem. Koleksi ini merangkum dokumentasi panggung termasuk Mahalini, Tanjung Perak Jazz Surabaya, hingga pertunjukan musik lintas genre dengan treatment warna moody blue dan kontras sinematik.",
    deliverables: [
      "High-ISO Low-Light Stage Photography",
      "Editorial Artist Portraits & Crowd Mood",
      "Custom Concert Color Grading Presets",
    ],
    tools: ["Adobe Lightroom Classic", "Lightroom Mobile", "Adobe Photoshop"],
    palette: ["#040E21", "#0EA5E9", "#F59E0B"],
    externalUrl: "https://www.instagram.com/rasendriyori/",
    externalLabel: "Lihat Highlight di Instagram",
    initialViews: 214,
    initialLikes: 51,
  },
  {
    slug: "geisha-live-in-concert",
    code: "PRJ-05",
    title: "Live Concert by Geisha & Halufest Stage",
    subtitle: "Published Behance Stage Photography Series",
    category: "Concert",
    year: "2024",
    client: "Live Stage Editorial · Behance Showcase",
    role: "Stage Photographer & Retoucher",
    designStyle: "Cinematic Concert Framing & Contrast Retouch",
    source: "Behance",
    featured: false,
    coverImage: "/portfolio/concert/geisha-01.webp",
    gallery: [
      {
        src: "/portfolio/concert/geisha-01.webp",
        caption: "Geisha Live on Stage — Center Vocalist & Band Composition",
        aspect: "landscape",
      },
      {
        src: "/portfolio/concert/geisha-02.webp",
        caption: "Dramatic Stage Backlight Silhouette — Geisha Live",
        aspect: "landscape",
      },
    ],
    summary:
      "Seri liputan konser langsung band Geisha yang dipublikasikan di Adobe Behance — memadukan potret panggung depan dan siluet dramatis.",
    story:
      "Bagian dari arsip konser 2024 di Adobe Behance bersama liputan Vierratale on Halufest. Berfokus pada ketajaman ekspresi vokalis, kedalaman panggung, dan pemisahan cahaya latar.",
    deliverables: [
      "Published Behance Concert Gallery",
      "Stage Retouch & Mood Grading",
      "Social & Press-Ready High-Res Stills",
    ],
    tools: ["Adobe Lightroom", "Adobe Photoshop"],
    palette: ["#050A14", "#1E3A8A", "#EC4899"],
    externalUrl:
      "https://www.behance.net/gallery/203570505/LIVE-CONCERT-BY-GEISHA",
    externalLabel: "Buka Proyek Behance",
    initialViews: 96,
    initialLikes: 19,
  },
  {
    slug: "poster-design-visual-storytelling",
    code: "PRJ-06",
    title: "Poster Design & Visual Storytelling Suite",
    subtitle: "Short Movie, Automotive, Sports & Campus Event Key Visuals",
    category: "Poster & Graphic",
    year: "2024–2026",
    client: "HMIF UISI, Film Production & Personal Explorations",
    role: "Graphic Designer & Photo Manipulator",
    designStyle: "High-Impact Typography & Editorial Poster Manipulation",
    source: "Figma",
    featured: true,
    coverImage: "/portfolio/posters/porsche-911.jpg",
    gallery: [
      {
        src: "/portfolio/posters/porsche-911.jpg",
        caption: "Porsche 911 Turbo — Clean Spec-Sheet Automotive Poster",
        aspect: "portrait",
      },
      {
        src: "/portfolio/posters/waras-short-movie.jpg",
        caption: 'Short Movie Poster "WARAS" — Dramatic Cinematic Composite',
        aspect: "portrait",
      },
      {
        src: "/portfolio/posters/toni-kroos.jpg",
        caption: "Toni Kroos Tribute — Dynamic Halftone Sports Graphic",
        aspect: "portrait",
      },
      {
        src: "/portfolio/posters/nobarday-idn-jpn.jpg",
        caption: "Nobarday Indonesia vs Japan — Matchday Event Poster",
        aspect: "portrait",
      },
      {
        src: "/portfolio/posters/ngobrol-pintar-ai.jpg",
        caption: "Ngobrol Pintar (NGOPI) — AI Career Roadmap Tech Seminar",
        aspect: "portrait",
      },
      {
        src: "/portfolio/posters/hari-batik-nasional.jpg",
        caption: "Hari Batik Nasional — Textured Cultural Commemoration",
        aspect: "portrait",
      },
    ],
    summary:
      "6 karya desain poster lintas tema — film pendek Waras, otomotif Porsche 911 Turbo, tribute Toni Kroos, seminar AI Career Roadmap, Nobarday, dan Hari Batik Nasional.",
    story:
      "Setiap poster dirancang untuk menerjemahkan ide dan emosi kompleks menjadi komposisi visual yang langsung menangkap perhatian audiens. Memadukan manipulasi foto presisi, tipografi ekspresif, tekstur kertas, dan disiplin grid modern.",
    deliverables: [
      "Cinematic Film & Event Key Art",
      "Automotive & Sports Tribute Posters",
      "Tech Seminar & Cultural Social Feeds",
    ],
    tools: ["Adobe Photoshop", "Figma", "Canva"],
    palette: ["#00294B", "#1D4ED8", "#EAB308"],
    externalUrl:
      "https://www.behance.net/gallery/256119703/Personal-Project-Portofolio",
    externalLabel: "Lihat di Behance",
    initialViews: 176,
    initialLikes: 42,
  },
  {
    slug: "indo-railway-media-infographics",
    code: "PRJ-07",
    title: "Indo Railway Media & KAI Information Design",
    subtitle: "Editorial News Graphics, GAPEKA 2026 & KAI Org Architecture",
    category: "Poster & Graphic",
    year: "2025–2026",
    client: "Indo Railway Media (@indorailwaymedia) · Rail Community",
    role: "Editorial Graphic Designer & Information Architect",
    designStyle: "Structured News Grid & Clean Transport Infographics",
    source: "Figma",
    featured: true,
    coverImage: "/portfolio/railway/irm-gapeka-2026.jpg",
    gallery: [
      {
        src: "/portfolio/railway/irm-gapeka-2026.jpg",
        caption: "Preview Perjalanan Kereta Api Jarak Jauh — GAPEKA 2026 Cover",
        aspect: "portrait",
      },
      {
        src: "/portfolio/railway/irm-perubahan-ka.jpg",
        caption: "Infografis Perubahan Nama & Jadwal KA Jarak Jauh (Anggrek & Dharmawangsa)",
        aspect: "portrait",
      },
      {
        src: "/portfolio/railway/irm-nusantara-explore.jpg",
        caption: "Breaking News — Uji Dinamis Kereta Nusantara Explore Balai Yasa SGU",
        aspect: "portrait",
      },
      {
        src: "/portfolio/railway/kai-daop8-structure.jpg",
        caption: "Diagram Struktur Organisasi PT. KAI Daop 8 Surabaya",
        aspect: "landscape",
      },
    ],
    summary:
      "Sistem desain grafis berita, tabel infografis perubahan GAPEKA 2026, hingga diagram struktur organisasi KAI Daop 8 Surabaya untuk ekosistem Indo Railway Media.",
    story:
      "Mengolah data teknis operasional perkeretaapian — mulai dari penggabungan jadwal KA Anggrek & Dharmawangsa, uji dinamis rangkaian Nusantara Explore di lintas Surabaya Gubeng–Lamongan, hingga hierarki manajerial Daop 8 — menjadi visual yang rapi, cepat dipahami, dan konsisten identitasnya.",
    deliverables: [
      "Breaking News Social Media Templates",
      "GAPEKA 2026 Schedule Comparison Infographics",
      "Vector Organizational Chart Systems",
    ],
    tools: ["Figma", "Adobe Photoshop"],
    palette: ["#00294B", "#0061B1", "#2B6437"],
    initialViews: 141,
    initialLikes: 31,
  },
  {
    slug: "jakarta-surabaya-street-transit",
    code: "PRJ-08",
    title: "Urban Street & Transit Chronicles",
    subtitle: "Jakarta Station Area, Commuter Line & Night Cityscapes",
    category: "Street & Rail",
    year: "2024–2026",
    client: "Personal Visual Essay · Instagram & Portfolio Book",
    role: "Street Photographer",
    designStyle: "Cyber-Blue Night Realism & Candid Urban Rhythm",
    source: "Multi-Platform",
    featured: true,
    coverImage: "/portfolio/street/urban-06.jpg",
    gallery: [
      {
        src: "/portfolio/street/urban-06.jpg",
        caption: "Blue Hour Window Portrait Inside Urban Commuter Carriage",
        aspect: "portrait",
      },
      {
        src: "/portfolio/street/urban-05.jpg",
        caption: "Commuter Line Passengers — Quiet Transit Storytelling",
        aspect: "portrait",
      },
      {
        src: "/portfolio/street/urban-03.jpg",
        caption: "Night Station Entrance Glow — Jakarta Urban Corridor",
        aspect: "portrait",
      },
      {
        src: "/portfolio/street/urban-04.jpg",
        caption: "Elevated City Night Lights & Street Motion",
        aspect: "portrait",
      },
      {
        src: "/portfolio/street/urban-07.jpg",
        caption: "Sudirman Pedestrian Bridge & Neon Evening Reflections",
        aspect: "portrait",
      },
      {
        src: "/portfolio/street/urban-08.jpg",
        caption: "Jakarta Night Crossing — Ambient Neon & Silhouette",
        aspect: "portrait",
      },
      {
        src: "/portfolio/street/urban-09.jpg",
        caption: "Motion Blur Commuter Train Passing Through Urban Steel",
        aspect: "portrait",
      },
      {
        src: "/portfolio/street/urban-10.jpg",
        caption: "KRL Commuter Line Series — Overhead Catenary Framing",
        aspect: "portrait",
      },
      {
        src: "/portfolio/street/urban-01.jpg",
        caption: "Stasiun MRT ASEAN — Architectural Glass Geometry",
        aspect: "portrait",
      },
      {
        src: "/portfolio/street/urban-02.jpg",
        caption: "Stasiun ASEAN National Vital Object Sign — Diagonal Editorial",
        aspect: "portrait",
      },
    ],
    summary:
      "Eksplorasi fotografi jalanan dan transportasi urban di Jakarta & Surabaya — menangkap keseharian komuter, refleksi malam, dan geometri stasiun.",
    story:
      "Berawal dari ketertarikan pada atmosfer stasiun dan pergerakan manusia di ruang publik, seri ini menampilkan keseimbangan antara ketenangan penumpang di dalam kereta, kilau lampu malam Sudirman–ASEAN, dan kecepatan KRL Commuter Line.",
    deliverables: [
      "10-Frame Urban & Transit Story Series",
      "Instagram Visual Essay Feeds",
      "Blue-Cyan Night Color Grading Style",
    ],
    tools: ["Adobe Lightroom Classic", "Lightroom Mobile"],
    palette: ["#041226", "#1E40AF", "#38BDF8"],
    externalUrl: "https://www.instagram.com/rasendriyori/",
    externalLabel: "Lihat di Instagram",
    initialViews: 164,
    initialLikes: 38,
  },
  {
    slug: "imx-2026-car-spotting",
    code: "PRJ-09",
    title: "IMX 2026 — Night Automotive Spotting",
    subtitle: "Widebody JDM Builds & Specular Night Framing",
    category: "Automotive",
    year: "2026",
    client: "Automotive Spotting Archive · Google Drive & IG Highlight",
    role: "Automotive Photographer",
    designStyle: "Low-Angle Dynamic Night Specular",
    source: "Google Drive",
    featured: true,
    coverImage: "/portfolio/automotive/imx-02.jpg",
    gallery: [
      {
        src: "/portfolio/automotive/imx-02.jpg",
        caption: "Metallic Lime Widebody Toyota 86 / BRZ — IMX 2026 Night Meet",
        aspect: "landscape",
      },
      {
        src: "/portfolio/automotive/imx-01.jpg",
        caption: "Crimson Street Spec Toyota 86 — Night Rolling Arrival",
        aspect: "portrait",
      },
    ],
    summary:
      "Dokumentasi car spotting langsung dari gelaran Indonesia Modification & Lifestyle Expo (IMX) 2026 — arsip asli Google Drive File Foto.",
    story:
      "Diambil langsung dari folder arsip Google Drive 'Foto Spotting Mobil / IMX 2026'. Memanfaatkan sudut rendah, pantulan bodi metalik di bawah lampu jalan malam, dan interaksi komunitas otomotif untuk menghasilkan nuansa midnight street culture.",
    deliverables: [
      "IMX 2026 Night Spotting Series",
      "High-Detail Paint & Rim Specular Edits",
      "Instagram Car Spot Highlight Archive",
    ],
    tools: ["Sony Camera System", "Adobe Lightroom Classic"],
    palette: ["#070D19", "#65A30D", "#991B1B"],
    externalUrl: "https://www.instagram.com/rasendriyori/",
    externalLabel: "Highlight Car Spot",
    initialViews: 112,
    initialLikes: 28,
  },
  {
    slug: "surabaya-gubeng-railway-hunting",
    code: "PRJ-10",
    title: "Surabaya Gubeng (SGU) — Railway Documentary",
    subtitle: "Human-Interest Station Operations & Railfan Archive",
    category: "Street & Rail",
    year: "2025–2026",
    client: "Sahabat Kereta & Google Drive Field Archive",
    role: "Documentary Photographer",
    designStyle: "Authentic Environmental Portraiture",
    source: "Google Drive",
    featured: false,
    coverImage: "/portfolio/hunting/sgu-01.jpg",
    gallery: [
      {
        src: "/portfolio/hunting/sgu-01.jpg",
        caption: "Insan Pengamanan & Stasiun KAI Surabaya Gubeng — Stainless Steel Coach Portrait",
        aspect: "portrait",
      },
      {
        src: "/portfolio/railway/irm-nusantara-explore.jpg",
        caption: "Uji Dinamis Kereta Nusantara Explore — Lintas Surabaya Gubeng–Lamongan",
        aspect: "portrait",
      },
    ],
    summary:
      "Potret dokumenter insan perkeretaapian dan aktivitas operasional di Stasiun Surabaya Gubeng (SGU) dari arsip asli Google Drive.",
    story:
      "Berbekal pengalaman sebagai Ex-Customer Service Mobile PT. KAI (Persero) dan Assistant Manager Internal PR & IT di komunitas Sahabat Kereta, saya mendokumentasikan sisi humanis petugas stasiun serta dinamika operasional kereta di Daop 8 Surabaya.",
    deliverables: [
      "Environmental Portraits of Railway Personnel",
      "Station & Rolling Stock Documentary Archive",
    ],
    tools: ["Sony Alpha RAW (.ARW)", "Adobe Lightroom Classic"],
    palette: ["#0B172A", "#EA580C", "#94A3B8"],
    initialViews: 94,
    initialLikes: 22,
  },
  {
    slug: "if-cast-college-podcast",
    code: "PRJ-11",
    title: "IF-CAST — College Podcast Producer & Editor",
    subtitle: "HMIF UISI Communication & Information Flagship Production",
    category: "Podcast & Media",
    year: "2025–2026",
    client: "Himpunan Mahasiswa Prodi Informatika (HMIF UISI)",
    role: "Podcast Producer, Video Editor & Thumbnail Designer",
    designStyle: "Modern Broadcast Framing & High-CTR Thumbnail Design",
    source: "Figma",
    featured: true,
    coverImage: "/portfolio/podcast/ifcast-ep1.jpg",
    gallery: [
      {
        src: "/portfolio/podcast/ifcast-ep1.jpg",
        caption: "IF-CAST Eps. 1 — Kuliah vs Organisasi (Kahima & Wakahima HMIF UISI)",
        aspect: "landscape",
      },
      {
        src: "/portfolio/podcast/ifcast-ep2.jpg",
        caption: "IF-CAST Eps. 2 — Dari Limbah Jadi Juara (CEO & CPO Demen Pasta P2MW)",
        aspect: "landscape",
      },
      {
        src: "/portfolio/podcast/ifcast-ep3.jpg",
        caption: "IF-CAST Eps. 3 — Maba Informatika Tembus Lomba Internasional (IYOS Malaysia)",
        aspect: "landscape",
      },
      {
        src: "/portfolio/podcast/ifcast-bts-01.jpg",
        caption: "Studio Set Lighting & Multi-Angle Camera Setup",
        aspect: "landscape",
      },
      {
        src: "/portfolio/podcast/ifcast-bts-02.jpg",
        caption: "Behind The Scenes — Recording & Audio Direction",
        aspect: "landscape",
      },
    ],
    summary:
      "Memproduksi 3 episode penuh podcast kehidupan kampus IF-CAST — dari konsep acara, tata kamera studio, penyuntingan video, hingga desain thumbnail.",
    story:
      "Berawal sebagai desainer di HMIF UISI, saya dipercaya menjadi Producer & Editor proyek flagship IF-CAST. Meski berformat 3 episode terkurasi, kami menjaga standar produksi tinggi dari pencahayaan set, audio, alur wawancara, hingga identitas visual tiap episodenya.",
    deliverables: [
      "3 Full-Length Multi-Camera Podcast Episodes",
      "Custom YouTube Episode Thumbnails",
      "Studio Lighting, Audio & Post-Production Pipeline",
    ],
    tools: ["Adobe Premiere Pro", "Adobe Photoshop", "Figma", "CapCut"],
    palette: ["#041B3B", "#1E40AF", "#F97316"],
    externalUrl:
      "https://www.behance.net/gallery/256119703/Personal-Project-Portofolio",
    externalLabel: "Lihat Detail di Behance",
    initialViews: 127,
    initialLikes: 27,
  },
  {
    slug: "tap-instory-graduation-portraits",
    code: "PRJ-12",
    title: "Tap Instory — Graduation Portraiture",
    subtitle: "Freelance Milestone & Editorial Portrait Photography",
    category: "Graduation",
    year: "2021–2026",
    client: "Tap Instory · Private & Campus Graduation Clients",
    role: "Founder & Lead Photographer",
    designStyle: "Timeless Warm & Classic Monochrome Portraiture",
    source: "Figma",
    featured: false,
    coverImage: "/portfolio/graduation/grad-03.jpg",
    gallery: [
      {
        src: "/portfolio/graduation/grad-03.jpg",
        caption: "Timeless Monochrome Editorial Graduation Portrait",
        aspect: "portrait",
      },
      {
        src: "/portfolio/graduation/grad-02.jpg",
        caption: "Candid Celebration With Friends & Bouquets",
        aspect: "portrait",
      },
      {
        src: "/portfolio/graduation/grad-04.jpg",
        caption: "Graceful Outdoor Campus Staircase Portrait",
        aspect: "portrait",
      },
      {
        src: "/portfolio/graduation/grad-01.jpg",
        caption: "Soft Golden Light Architectural Framing",
        aspect: "portrait",
      },
      {
        src: "/portfolio/graduation/grad-05.jpg",
        caption: "Minimalist B&W Detail — Graduation Medallion",
        aspect: "portrait",
      },
      {
        src: "/portfolio/graduation/grad-06.jpg",
        caption: "Joyful Milestone Throw & Candid Expression",
        aspect: "portrait",
      },
    ],
    summary:
      "Layanan fotografi wisuda profesional melalui brand freelance Tap Instory — memadukan potret solo elegan, monokrom klasik, dan selebrasi candid.",
    story:
      "Wisuda adalah tonggak penting hasil kerja keras bertahun-tahun. Melalui Tap Instory yang saya dirikan sejak 2021, setiap sesi diarahkan secara personal agar emosi kebanggaan bersama keluarga dan sahabat terabadikan secara elegan dan tak lekang waktu.",
    deliverables: [
      "Directed Solo & Group Graduation Sessions",
      "Warm Natural & B&W Editorial Retouching",
      "Curated Digital Delivery Catalogs",
    ],
    tools: ["Adobe Lightroom Classic", "Adobe Photoshop"],
    palette: ["#091326", "#334155", "#E2E8F0"],
    externalUrl:
      "https://www.behance.net/gallery/256119703/Personal-Project-Portofolio",
    externalLabel: "Lihat di Behance",
    initialViews: 108,
    initialLikes: 24,
  },
  {
    slug: "capturing-light-and-stories-guide",
    code: "PRJ-13",
    title: "Capturing Light & Stories — Photography Guide",
    subtitle: "15-Slide Educational Editorial & Brand Presentation Deck",
    category: "Editorial Guide",
    year: "2025",
    client: "Photo & Creative Digital · Published on Behance",
    role: "Author, Photographer & Editorial Designer",
    designStyle: "Minimalist Educational Editorial & Visual Guide",
    source: "Behance",
    featured: false,
    coverImage: "/portfolio/guide/capturing-light-cover.jpg",
    gallery: [
      {
        src: "/portfolio/guide/capturing-light-cover.jpg",
        caption: "Cover — Capturing Light and Stories: A Guide to Photography Basics",
        aspect: "landscape",
      },
      {
        src: "/portfolio/guide/capturing-light-02.jpg",
        caption: "Visual Breakdown — Exposure, Shutter Speed & Storytelling",
        aspect: "landscape",
      },
      {
        src: "/portfolio/guide/capturing-light-03.jpg",
        caption: "Composition & Light Control Practical Guide",
        aspect: "landscape",
      },
    ],
    summary:
      "Deck edukasi visual 15 halaman mengenai dasar fotografi, segitiga eksposur, dan komposisi yang dirancang dan dipublikasikan di Adobe Behance.",
    story:
      "Memadukan keahlian fotografi lapangan dengan kemampuan desain editorial, deck ini menyajikan materi dasar fotografi secara visual dan mudah dipahami untuk komunitas kreatif dan pemula.",
    deliverables: [
      "15-Slide Photography Fundamentals Deck",
      "Custom Diagrams & Photo Examples",
      "Published Behance Educational Showcase",
    ],
    tools: ["Figma", "Adobe Photoshop", "Adobe Lightroom"],
    palette: ["#040C1C", "#1D4ED8", "#93C5FD"],
    externalUrl:
      "https://www.behance.net/gallery/219971965/Capturing-Light-and-Stories-by-Rasendriyo",
    externalLabel: "Baca Lengkap di Behance",
    initialViews: 89,
    initialLikes: 18,
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  // Experience
  {
    id: "exp-mrt",
    group: "Experience",
    period: "Agu 2026 – Okt 2026",
    organization: "PT. MRT Jakarta (Perseroda)",
    role: "Corporate Communication / Corporate Secretary Intern",
    location: "Jakarta, Indonesia",
    badge: "Flagship Internship",
    highlights: [
      "Bertugas sebagai Photographer & Videographer dokumentasi korporat untuk katalog resmi dan Annual Report.",
      "Meliput Signage & Naming Rights, kunjungan terowongan proyek Fase 2A CP 201 Monas, sosialisasi Komisi Informasi, serta koridor Bundaran HI–Thamrin.",
      "Beberapa foto terpilih dan dipublikasikan langsung sebagai cover feed & Reels Instagram resmi MRT Jakarta.",
    ],
  },
  {
    id: "exp-tapinstory",
    group: "Experience",
    period: "2021 – 2026",
    organization: "Tap Instory (Freelance Photography)",
    role: "Founder & Lead Photographer",
    location: "Surabaya & Gresik",
    badge: "Founder",
    highlights: [
      "Mendirikan dan mengelola layanan fotografi wisuda, potret editorial, serta liputan event independen selama 5+ tahun.",
      "Menangani end-to-end mulai dari creative direction, pemotretan, color grading Lightroom, hingga delivery klien.",
    ],
  },
  {
    id: "exp-kai",
    group: "Experience",
    period: "2022 – 2026",
    organization: "PT. Kereta Api Indonesia (Persero)",
    role: "Ex-Customer Service Mobile",
    location: "Surabaya, Indonesia",
    highlights: [
      "Memberikan layanan informasi langsung, asistensi penumpang, dan komunikasi publik berstandar BUMN perkeretaapian.",
      "Memperkuat kemampuan komunikasi interpersonal, problem solving cepat, dan wawasan operasional transportasi rel.",
    ],
  },
  {
    id: "exp-dns",
    group: "Experience",
    period: "2022 – 2025",
    organization: "DNS Project",
    role: "Project Manager — Director, Videographer & Editor",
    location: "Surabaya, Indonesia",
    highlights: [
      "Memimpin manajemen produksi kreatif dari pra-produksi, penyutradaraan, pengambilan gambar, hingga post-production.",
      "Menjaga kualitas pacing editing dan visual consistency lintas proyek video & dokumentasi.",
    ],
  },
  // Organization
  {
    id: "org-sk-am",
    group: "Organization",
    period: "2025 – Sekarang",
    organization: "Sahabat Kereta Train Community",
    role: "Assistant Manager — Internal Public Relation & Technology Information",
    location: "Nasional / Surabaya",
    badge: "Leadership",
    highlights: [
      "Mengelola komunikasi internal, relasi komunitas, serta dukungan sistem informasi dan publikasi digital komunitas perkeretaapian.",
    ],
  },
  {
    id: "org-hmif",
    group: "Organization",
    period: "Sep 2025 – Agu 2026",
    organization: "Himpunan Mahasiswa Prodi Informatika (HMIF UISI)",
    role: "Specialist Staff — Communication & Information Division",
    location: "UISI, Gresik",
    highlights: [
      "Dipercaya menjadi Producer & Editor program podcast kampus IF-CAST (3 episode penuh) serta desainer poster event seminar & media sosial.",
    ],
  },
  {
    id: "org-irm",
    group: "Organization",
    period: "Aktif",
    organization: "Indo Railway Media (@indorailwaymedia)",
    role: "Editorial Designer & Visual Media Contributor",
    location: "Indonesia",
    highlights: [
      "Merancang layout Breaking News, infografis GAPEKA 2026, hingga diagram struktur organisasi KAI Daop 8 Surabaya.",
    ],
  },
  {
    id: "org-sk-staff",
    group: "Organization",
    period: "2019 – 2025",
    organization: "Sahabat Kereta Train Community",
    role: "Coordination Staff — Surabaya Area",
    location: "Surabaya, Indonesia",
    highlights: [
      "Mengkoordinasikan agenda komunitas, dokumentasi lapangan, dan kampanye edukasi keselamatan perkeretaapian area Surabaya.",
    ],
  },
  // Education
  {
    id: "edu-uisi",
    group: "Education",
    period: "2023 – Sekarang",
    organization: "Universitas Internasional Semen Indonesia (UISI)",
    role: "S1 Informatika (Informatics)",
    location: "Gresik, Jawa Timur",
    badge: "Current",
    highlights: [
      "Memadukan latar belakang teknologi informatika dengan keahlian komunikasi visual, desain digital, dan produksi multimedia.",
    ],
  },
  {
    id: "edu-sman18",
    group: "Education",
    period: "2019 – 2022",
    organization: "SMA Negeri 18 Surabaya",
    role: "Senior High School",
    location: "Surabaya, Jawa Timur",
    highlights: [
      "Memulai perjalanan profesional fotografi, pengoperasian kamera, dan komunitas perkeretaapian sejak 2019.",
    ],
  },
  // Volunteer & Awards
  {
    id: "award-komdigi",
    group: "Volunteer & Awards",
    period: "Juli 2025",
    organization: "Komdigi Gresik — Gresik Video Competition",
    role: "Juara 2 (Grade 2) — Design & Creative Team",
    location: "Gresik, Jawa Timur",
    badge: "Achievement",
    highlights: [
      "Meraih peringkat Juara 2 dalam kompetisi video tingkat kabupaten dengan kontribusi pada desain visual dan produksi kreatif tim.",
    ],
  },
  {
    id: "vol-tpj",
    group: "Volunteer & Awards",
    period: "Juni 2026",
    organization: "Tanjung Perak Jazz, Surabaya",
    role: "Volunteer Concert Photographer",
    location: "Surabaya, Jawa Timur",
    badge: "Volunteer",
    highlights: [
      "Mendokumentasikan penampilan musisi jazz, tata panggung, dan atmosfer festival musik tahunan di kawasan pelabuhan Surabaya.",
    ],
  },
  {
    id: "vol-herock",
    group: "Volunteer & Awards",
    period: "September 2024",
    organization: "Herock Distortion",
    role: "Production Team Volunteer",
    location: "Surabaya, Jawa Timur",
    badge: "Volunteer",
    highlights: [
      "Terlibat langsung dalam koordinasi teknis dan produksi acara musik berskala komunitas.",
    ],
  },
];

export const SOFTWARE_SKILLS: SoftwareSkill[] = [
  {
    name: "Adobe Lightroom Classic",
    shortCode: "LrC",
    category: "Color & RAW Pipeline",
    proficiency: 96,
    focus: "RAW processing, corporate blue grading, batch concert & street workflows",
  },
  {
    name: "Adobe Photoshop",
    shortCode: "Ps",
    category: "Retouch & Key Visual",
    proficiency: 93,
    focus: "Poster manipulation, editorial retouching, key art & typography composites",
  },
  {
    name: "Figma",
    shortCode: "Fg",
    category: "Editorial & UI Layout",
    proficiency: 92,
    focus: "Portfolio decks, social media systems, organizational diagrams & web UI",
  },
  {
    name: "Adobe Premiere Pro",
    shortCode: "Pr",
    category: "Video Post-Production",
    proficiency: 90,
    focus: "Multi-cam podcast editing (IF-CAST), event reels & corporate recaps",
  },
  {
    name: "Adobe Lightroom Mobile",
    shortCode: "LrM",
    category: "Rapid Field Delivery",
    proficiency: 95,
    focus: "Fast-turnaround on-site mobile color grading for social media publishing",
  },
  {
    name: "CapCut",
    shortCode: "Cc",
    category: "Short-Form Reels",
    proficiency: 91,
    focus: "Vertical dynamic cuts, pacing transitions & social media short video",
  },
  {
    name: "Canva",
    shortCode: "Cv",
    category: "Rapid Collateral",
    proficiency: 88,
    focus: "Collaborative templates, rapid organization announcements & slide assets",
  },
];

export const CREATIVE_SKILLS = [
  "Visual Composition",
  "Visual Storytelling",
  "Color & Light Craft",
  "Corporate Brand Alignment",
  "Low-Light Stage Control",
  "Editorial Layout Hierarchy",
  "Multi-Cam Production",
  "Photo Manipulation",
];

export const PERSONAL_SKILLS = [
  "Creativity",
  "Teamwork",
  "Attention to Detail",
  "Fast Learner",
  "Receptiveness to Feedback",
  "Project Management",
];

export const ALL_CATEGORIES: ("Semua" | PortfolioCategory)[] = [
  "Semua",
  "MRT Jakarta",
  "Concert",
  "Street & Rail",
  "Poster & Graphic",
  "Automotive",
  "Podcast & Media",
  "Graduation",
  "Editorial Guide",
];
