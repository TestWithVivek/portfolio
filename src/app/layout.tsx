import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { MouseGlow } from "@/components/motion/mouse-glow";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { communityContent } from "@/data/community";
import { siteConfig, socialLinks } from "@/data/site";
import { withBasePath } from "@/lib/base-path";
import "./globals.css";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: "QA Engineer",
  url: siteConfig.url,
  email: `mailto:${siteConfig.email}`,
  telephone: siteConfig.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kolhapur",
    addressRegion: "Maharashtra",
    addressCountry: "IN"
  },
  sameAs: [
    ...socialLinks.filter((link) => !link.href.startsWith("mailto:")).map((link) => link.href),
    ...communityContent.items.filter((item) => item.url).map((item) => item.url)
  ],
  knowsAbout: [
    "Software Testing",
    "Test Automation",
    "Playwright",
    "Selenium WebDriver",
    "API Testing",
    "Manual Testing",
    "CI/CD",
    "Java",
    "JavaScript"
  ]
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  icons: {
    icon: withBasePath("/icon"),
    apple: withBasePath("/apple-icon")
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description
  },
  robots: {
    index: true,
    follow: true
  },
  alternates: {
    canonical: siteConfig.url
  }
};

export const viewport: Viewport = {
  themeColor: "#FDFBF6",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SmoothScroll />
        <MouseGlow />
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
