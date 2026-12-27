import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FAQS, GOOGLE_MAPS_URL } from "@/data/hotel-data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://damodardham.in";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const tiroDeva = Tiro_Devanagari_Hindi({
  variable: "--font-deva",
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8f1" },
    { media: "(prefers-color-scheme: dark)", color: "#2c1411" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Damodar Dham — Pilgrim & Heritage Stay in Nathdwara, Rajasthan",
    template: "%s | Damodar Dham, Nathdwara",
  },
  description:
    "Stay at Damodar Dham in Rampura, Nathdwara (313301) — 7 minutes on foot from Shrinathji Temple, 1 km from SH-49, and 2 km from Statue of Belief. Compare live room rates, indoor parking, guest reviews & nearby temples.",
  applicationName: "Damodar Dham",
  keywords: [
    "Damodar Dham",
    "Damodar Dham Nathdwara",
    "damodardham",
    "hotel near Shrinathji Temple",
    "Rampura Nathdwara hotel",
    "pilgrim stay Nathdwara",
    "hotel near Statue of Belief Nathdwara",
    "Nathdwara family hotel with parking",
    "Vishwas Swaroopam stay",
    "Nathdwara accommodation 313301",
    "Rajasthan pilgrimage hotel",
  ],
  authors: [{ name: "Damodar Dham" }],
  creator: "Damodar Dham",
  publisher: "Damodar Dham",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Damodar Dham — Rampura, Nathdwara, Rajasthan",
    description:
      "Rated 4.1★ by 1,897 guests. Standard Room ₹2,500, Deluxe ₹3,000, Super Deluxe ₹3,500, Suite ₹4,000 & Family Room ₹5,000 near Shrinathji Temple.",
    url: SITE_URL,
    siteName: "Damodar Dham",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/damodar-dham-hero-hd.jpg",
        width: 1200,
        height: 630,
        alt: "Damodar Dham building facade in Rampura, Nathdwara near Shrinathji Temple",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Damodar Dham — Pilgrim & Heritage Stay in Nathdwara",
    description:
      "Rated 4.1★ by 1,897 guests. Rooms from ₹2,500 to ₹5,000 (Standard, Deluxe, Super Deluxe, Suite & Family) near Shrinathji Temple.",
    images: ["/images/damodar-dham-hero-hd.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "travel",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
};

const jsonLdHotel = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Damodar Dham",
  alternateName: ["Damodardham", "श्री दामोदर धाम"],
  description:
    "Comfortable pilgrim and heritage stay in Rampura, Nathdwara, Rajasthan — 7 minutes on foot from Shrinathji Temple, 1 km from SH-49, and 2 km from Statue of Belief.",
  url: SITE_URL,
  telephone: "+91-70026-05556",
  hasMap: GOOGLE_MAPS_URL,
  image: [
    `${SITE_URL}/images/damodar-dham-hero-hd.jpg`,
    `${SITE_URL}/images/damodar-dham-lobby.jpg`,
    `${SITE_URL}/images/standard-room.jpg`,
    `${SITE_URL}/images/family-room.jpg`,
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rampura",
    addressLocality: "Nathdwara",
    addressRegion: "Rajasthan",
    postalCode: "313301",
    addressCountry: "IN",
  },
  priceRange: "₹2,500 – ₹5,000",
  currenciesAccepted: "INR",
  checkinTime: "12:00",
  checkoutTime: "11:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.1",
    reviewCount: "1897",
    bestRating: "5",
    worstRating: "1",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Indoor Parking", value: true },
    { "@type": "LocationFeatureSpecification", name: "Car Cleaning Service", value: true },
    { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
    { "@type": "LocationFeatureSpecification", name: "Free Cancellation Options", value: true },
  ],
  makesOffer: [
    {
      "@type": "Offer",
      name: "Standard Room",
      price: "2500",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Deluxe Room",
      price: "3000",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Super Deluxe",
      price: "3500",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Suite Room",
      price: "4000",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Family Room",
      price: "5000",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  ],
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${plusJakarta.variable} ${tiroDeva.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdHotel) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground selection:bg-gold/30">
        <TooltipProvider>
          <Toaster richColors position="top-center" />
          {children}
        </TooltipProvider>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
