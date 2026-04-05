import type { Metadata } from "next";
import { DM_Sans, Great_Vibes, Playfair_Display } from "next/font/google";
import { Compass, FileText, Home, Info, Mail, MapPinned } from "lucide-react";
import Link from "next/link";
import { ZenithEditorialMark } from "@/components/brand/ZenithEditorialMark";
import { AnalyticsAndHeatmap } from "@/components/infra/AnalyticsAndHeatmap";
import { GlobalHeaderFilters } from "@/components/infra/GlobalHeaderFilters";
import { SilkSiteBackground } from "@/components/infra/SilkSiteBackground";
import { SiteIntroOverlay } from "@/components/infra/SiteIntroOverlay";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";
import { cn } from "@/lib/utils";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const zenithScript = Great_Vibes({
  variable: "--font-zenith-script",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zenithfarmsteads.com"),
  title: {
    default: "Zenith Farmsteads & Homesteads",
    template: "%s | Zenith Farmsteads & Homesteads",
  },
  description:
    "Premium agricultural land and open-plot investment opportunities in Buchenalli, Hallikhed, and nearby growth corridors.",
  keywords: [
    "Zenith Farmsteads",
    "Buchenalli land investment",
    "Hallikhed farm land",
    "Zaheerabad land deals",
    "NIMZ investment",
    "agricultural land Telangana",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Zenith Farmsteads & Homesteads",
    description:
      "Group-deal opportunities in premium agri-lands near Zaheerabad and Hallikhed with clear investment pathways.",
    url: "https://zenithfarmsteads.com",
    siteName: "Zenith Farmsteads & Homesteads",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Zenith farm land investment opportunities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenith Farmsteads & Homesteads",
    description:
      "Explore Buchenalli and Hallikhed group-deal opportunities with Zenith.",
    images: ["/twitter-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full min-h-full bg-background",
        "antialiased",
        playfair.variable,
        dmSans.variable,
        zenithScript.variable,
        "font-sans",
      )}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* suppressHydrationWarning: extensions (e.g. Grammarly) inject attributes on <body> before React hydrates */}
      <body className="relative min-h-full bg-transparent text-foreground" suppressHydrationWarning>
        <GlobalHeaderFilters />
        <ThemeProvider>
          <SilkSiteBackground />
          <SiteIntroOverlay />
          <div className="relative z-10">
            <header className="site-header sticky top-0 z-30">
              <div className="mx-auto flex w-full max-w-[min(100vw,1600px)] items-center justify-between gap-2 px-3 py-2 md:px-8 md:py-3">
                <Link href="/" className="brand-mark">
                  <ZenithEditorialMark variant="header" />
                </Link>
                <nav className="nav-links">
                  <Link href="/" className="nav-link nav-link--shimmer hidden sm:inline">
                    Home
                  </Link>
                  <Link href="/projects" className="nav-link nav-link--shimmer hidden sm:inline">
                    Projects
                  </Link>
                  <Link href="/nimz" className="nav-link nav-link--shimmer hidden sm:inline">
                    NIMZ
                  </Link>
                  <Link href="/connectivity" className="nav-link nav-link--shimmer hidden sm:inline">
                    Map
                  </Link>
                  <Link href="/about" className="nav-link nav-link--shimmer hidden md:inline">
                    About
                  </Link>
                  <Link href="/contact" className="nav-link nav-link--shimmer hidden sm:inline">
                    Contact
                  </Link>
                  <Link
                    href="/#contact"
                    className="btn btn-primary btn-sm whitespace-nowrap px-4 py-2"
                  >
                    Book Visit
                  </Link>
                </nav>
              </div>
            </header>
            {children}
            <div className="mobile-cta-bar">
              <Link href="/" className="mobile-cta-btn secondary" aria-label="Home">
                <Home aria-hidden />
              </Link>
              <Link href="/projects" className="mobile-cta-btn secondary" aria-label="Projects">
                <Compass aria-hidden />
              </Link>
              <Link href="/nimz" className="mobile-cta-btn secondary" aria-label="NIMZ">
                <FileText aria-hidden />
              </Link>
              <Link href="/connectivity" className="mobile-cta-btn secondary" aria-label="Map">
                <MapPinned aria-hidden />
              </Link>
              <Link href="/about" className="mobile-cta-btn secondary" aria-label="About">
                <Info aria-hidden />
              </Link>
              <Link href="/contact" className="mobile-cta-btn secondary" aria-label="Contact">
                <Mail aria-hidden />
              </Link>
            </div>
          </div>
          <AnalyticsAndHeatmap />
        </ThemeProvider>
      </body>
    </html>
  );
}
