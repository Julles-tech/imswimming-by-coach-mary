import type { Metadata } from "next";
import { Baloo_2, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WhatsappFab } from "@/components/layout/whatsapp-fab";
import { ThemeProvider } from "@/components/theme-provider";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const baloo = Baloo_2({
  subsets: ["latin"],
  variable: "--font-baloo",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Swim Lessons in Oud Metha, Dubai`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: [
    "swimming lessons Dubai",
    "swim coach Oud Metha",
    "baby swimming Dubai",
    "private swim lessons Dubai",
    "kids swimming classes Dubai",
    "adult swimming lessons Dubai",
    "home pool swim coach Dubai",
  ],
  authors: [{ name: siteConfig.founder.name }],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: siteConfig.name,
    description: siteConfig.description,
    image: `${siteConfig.url}/logo/imswimming-logo-mark.webp`,
    telephone: siteConfig.contact.phoneE164,
    email: siteConfig.contact.email,
    priceRange: "AED",
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.area,
      addressRegion: siteConfig.location.city,
      addressCountry: "AE",
    },
    areaServed: "Dubai, UAE",
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
    },
    sameAs: [siteConfig.contact.instagram, siteConfig.contact.tiktok],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${baloo.variable} ${jakarta.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-500 focus:px-5 focus:py-3 focus:font-display focus:font-bold focus:text-navy-950"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsappFab />
        </ThemeProvider>
      </body>
    </html>
  );
}
