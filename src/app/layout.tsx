import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { communityContent } from "@/data/community";
import { siteConfig, socialLinks } from "@/data/site";
import { withBasePath } from "@/lib/base-path";
import "./globals.css";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.city,
    addressRegion: "Maharashtra",
    addressCountry: "IN"
  },
  sameAs: [
    ...socialLinks.filter((link) => !link.href.startsWith("mailto:")).map((link) => link.href),
    ...communityContent.items
      .filter(({ platform }) => platform === "YouTube" || platform === "Topmate")
      .map(({ url }) => url)
  ],
  knowsAbout: [
    "Software Testing",
    "Test Automation",
    "Playwright",
    "Selenium WebDriver",
    "API Testing",
    "Manual Testing",
    "CI/CD",
    "AI-assisted testing",
    "Java",
    "JavaScript"
  ]
};

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap"
});

const socialImage = {
  url: new URL(withBasePath("/opengraph-image.png"), siteConfig.url),
  width: 1200,
  height: 630,
  type: "image/png",
  alt: siteConfig.title
};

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
    icon: withBasePath("/icon.png"),
    apple: withBasePath("/apple-icon.png")
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [socialImage]
  },
  twitter: {
    card: "summary_large_image",
    images: [socialImage],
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
  themeColor: "#f8f7f3",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
