import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://muskan-portfolio-sepia.vercel.app";
const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Muskan Yadav";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Part code, part canvas`,
    template: `%s — ${siteName}`,
  },
  description:
    "The interactive portfolio of Muskan Yadav — an exhibition of work across code, design, poster art, motion and websites. Part code, part canvas, entirely driven by curiosity.",
  keywords: [
    "Muskan Yadav",
    "portfolio",
    "designer",
    "developer",
    "poster art",
    "motion design",
    "web development",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: `${siteName} — Part code, part canvas`,
    description:
      "An interactive digital art exhibition. Work across code, design, poster art, motion and websites.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${siteName} — portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Part code, part canvas`,
    description:
      "An interactive digital art exhibition. Work across code, design, poster art, motion and websites.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171719",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="no-js">
      <head>
        {/* Fonts loaded via <link> (next/font/google needs network at build
            time; this keeps builds hermetic and lets the browser cache). */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
        {/* Remove the no-js class as soon as JS runs so reveal animations work. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.remove('no-js');`,
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        {/* Global grain texture layer (decorative, under 5% opacity) */}
        <div className="grain-layer" aria-hidden="true" />
      </body>
    </html>
  );
}
