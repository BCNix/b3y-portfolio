import type { Metadata } from "next";
import { Newsreader, IBM_Plex_Mono } from "next/font/google";
import "@/styles/globals.css";
import { profile } from "@/data/site";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WatercolorFilters from "@/components/layout/WatercolorFilters";
import { NavigationTracker } from "@/components/layout/BackLink";
import ScrollReveal from "@/components/layout/ScrollReveal";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://biely.dev"),
  title: {
    default: `${profile.name} · ${profile.role}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.tagline,
  openGraph: {
    type: "website",
    siteName: profile.name,
    locale: "en_CA",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plexMono.variable} h-full scroll-pt-30 antialiased sm:scroll-pt-22`}
    >
      <body className="min-h-full flex flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <NavigationTracker />
        <ScrollReveal />
        <WatercolorFilters />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
