import type { Metadata } from "next";
import "@fontsource/syne/500.css";
import "@fontsource/syne/600.css";
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import "@fontsource/newsreader/400.css";
import "@fontsource/newsreader/400-italic.css";
import "@fontsource/newsreader/500.css";
import "@fontsource/newsreader/500-italic.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { AudioProvider } from "@/components/AudioProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { artistProfile } from "@/data/artist";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: `${artistProfile.stageName} (${artistProfile.legalName}) — Official Artist Portfolio`,
  description: artistProfile.heroIntro,
  openGraph: {
    title: `${artistProfile.stageName} — Vocalist, Performer & Gavaiya Live`,
    description: artistProfile.heroStatement,
    type: "website",
    images: [
      {
        url: artistProfile.heroPrimaryPhoto,
        alt: `${artistProfile.stageName} — ${artistProfile.legalName}`,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#080706] text-[#F5F0E8] antialiased selection:bg-[#D99B52]/30">
        <SmoothScrollProvider>
          <AudioProvider>
            <div className="film-grain fixed inset-0 z-[60]" aria-hidden="true" />
            <Navbar />
            {children}
          </AudioProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
