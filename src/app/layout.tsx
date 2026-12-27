import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B0F17",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.domain),
  title: {
    default: `${BUSINESS.name} — New Jersey Auto Services, DMV, Body & Paint, Glass & Keys`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    "Over 20 years serving New Jersey drivers. Fast NJ DMV services, Buy · Sell · Trade · Finance, Auto Body & Paint, Auto Glass repair & replacement, and Car Key Making. Select your service and book directly on WhatsApp.",
  keywords: [
    "Kumar Auto Care USA",
    "Kumar Auto Care NJ",
    "New Jersey auto services",
    "NJ DMV services",
    "car title transfer New Jersey",
    "auto body and paint NJ",
    "windshield repair New Jersey",
    "car key making NJ",
    "key fob programming NJ",
    "buy sell trade finance cars NJ",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BUSINESS.domain,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} — Complete Automotive Care in New Jersey`,
    description:
      "DMV Services, Buy · Sell · Trade · Finance, Auto Body & Paint, Auto Glass & Car Key Making in New Jersey. Pick your service and send your request directly on WhatsApp.",
    images: [
      {
        url: "/images/hero-auto-care.jpg",
        width: 1280,
        height: 720,
        alt: "Kumar Auto Care USA — Modern automotive care studio in New Jersey",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.name} — New Jersey Auto Services`,
    description:
      "20+ years serving New Jersey. DMV, Body & Paint, Auto Glass, Car Keys & Vehicle Sales/Finance. Book straight on WhatsApp.",
    images: ["/images/hero-auto-care.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: BUSINESS.name,
    alternateName: BUSINESS.njName,
    url: BUSINESS.domain,
    image: `${BUSINESS.domain}/images/hero-auto-care.jpg`,
    telephone: BUSINESS.phoneTel,
    email: BUSINESS.email,
    areaServed: {
      "@type": "State",
      name: "New Jersey",
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: "NJ",
      addressCountry: "US",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "09:00",
        closes: "16:00",
      },
    ],
    sameAs: [BUSINESS.socials.facebook, BUSINESS.socials.instagram],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Automotive Services",
      itemListElement: SERVICE_CATEGORIES.map((category) => ({
        "@type": "OfferCatalog",
        name: category.name,
        url: `${BUSINESS.domain}/services/${category.slug}`,
        itemListElement: category.services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            description: service.description,
          },
        })),
      })),
    },
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-[#F8FAFC] font-sans text-slate-900 overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
