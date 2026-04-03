import type { Metadata } from "next";
import { Cinzel, Libre_Baskerville } from "next/font/google";
import Link from "next/link";
import { AnalyticsAndHeatmap } from "@/components/infra/AnalyticsAndHeatmap";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const libre = Libre_Baskerville({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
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
      className={`${cinzel.variable} ${libre.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <header className="site-header sticky top-0 z-30">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 md:px-6">
            <Link href="/" className="brand-mark">
              <span className="display-font">Zenith Estates</span>
              <span>Farmsteads & Homesteads</span>
            </Link>
            <nav className="nav-links">
              <Link href="/" className="nav-link">
                Home
              </Link>
              <Link href="/projects" className="nav-link">
                Projects
              </Link>
              <Link href="/about" className="nav-link hidden sm:inline">
                About
              </Link>
              <Link href="/contact" className="nav-link">
                Contact
              </Link>
              <Link
                href="/#contact"
                className="btn btn-primary btn-sm"
              >
                Book Visit
              </Link>
            </nav>
          </div>
        </header>
        {children}
        <AnalyticsAndHeatmap />
      </body>
    </html>
  );
}
