import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://rasendriyo.web.id"
  ),
  title: "Rasendriyo Reswara Iriawanto — Visual Director, Photographer & Creative Designer",
  description:
    "Futuristic personal portfolio of Rasendriyo Reswara Iriawanto (Riyo) — Photographer, Videographer, Video Editor, Graphic Designer, and Producer. Showcasing corporate editorial works for PT. MRT Jakarta, live concert photography, urban transit stories, automotive spotting, poster design, and media production.",
  keywords: [
    "Rasendriyo Reswara Iriawanto",
    "rasendriyori",
    "rasendriyoi",
    "Photographer Surabaya",
    "Photographer Jakarta",
    "MRT Jakarta Editorial Photography",
    "Concert Photography Indonesia",
    "Videographer",
    "Graphic Designer",
    "Visual Storytelling",
  ],
  authors: [{ name: "Rasendriyo Reswara Iriawanto" }],
  openGraph: {
    title: "Rasendriyo Reswara Iriawanto — Futuristic Visual Portfolio",
    description:
      "Photography, Videography, Editorial Direction, Poster Design & Media Production crafted across Surabaya and Jakarta.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/portfolio/profile/riyo-mrt-portrait.jpg",
        width: 932,
        height: 1400,
        alt: "Rasendriyo Reswara Iriawanto — Visual Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rasendriyo Reswara Iriawanto — Visual Director & Photographer",
    description:
      "Explore curated photography, MRT Jakarta corporate editorial, live concerts, street transit stories, and graphic design.",
    images: ["/portfolio/profile/riyo-mrt-portrait.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#02050c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} dark scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full bg-[#02050c] text-[#f0f7ff] font-sans selection:bg-sky-500/30 selection:text-sky-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
