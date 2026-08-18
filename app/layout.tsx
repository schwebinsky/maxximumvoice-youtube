import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.maxximumvoice.com"),
  title: {
    default: "MAXXIMUM Voice – Vocal Coaching Berlin",
    template: "%s | MAXXIMUM Voice",
  },
  description:
    "Individuelles Vocal Coaching und Gesangsunterricht in Berlin & Brandenburg: Atemtechnik, Belting, Mixed Voice, Songinterpretation und Bühnenpräsenz.",
  keywords: [
    "Vocal Coaching Berlin",
    "Gesangsunterricht Berlin",
    "Gesangscoach Berlin",
    "Vocal Coach Brandenburg",
    "Gesangsunterricht Brandenburg",
    "Belting Unterricht Berlin",
    "Mixed Voice Coaching",
    "Stimmtraining Berlin",
  ],
  authors: [{ name: "MAXXIMUM Voice" }],
  creator: "MAXXIMUM Voice",
  openGraph: {
    type: "website",
    locale: "de_DE",
    alternateLocale: "en_GB",
    siteName: "MAXXIMUM Voice",
    title: "MAXXIMUM Voice – Vocal Coaching Berlin",
    description:
      "Singen ist kein Geheimnis, sondern Technik, Gefühl und Mut. Individuelles Vocal Coaching in Berlin & Brandenburg.",
    images: [{ url: "/images/maxximum-voice-hero.jpg", width: 1536, height: 2048, alt: "MAXXIMUM Voice – Vocal Coach in Berlin" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MAXXIMUM Voice – Vocal Coaching Berlin",
    description: "Individuelles Vocal Coaching in Berlin & Brandenburg.",
    images: ["/images/maxximum-voice-hero.jpg"],
  },
  robots: { index: true, follow: true },
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
