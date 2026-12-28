import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS, NJ_REGIONS } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingContactButtons } from "@/components/FloatingContactButtons";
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
  themeColor: "#0B1220",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.domain),
  title: {
    default: `${BUSINESS.name} — New Jersey, USA Auto Care, Home & Mobile Service, DMV, Glass & Keys`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    "Service Location: New Jersey, USA. Over 20 years providing at-home & mobile windshield repair/replacement, mobile car key making & lockouts, NJ DMV paperwork, Auto Body & Paint, and Buy · Sell · Trade · Finance across all 21 NJ counties. Book via WhatsApp.",
  keywords: [
    "Kumar Auto Care USA",
    "Kumar Auto Care NJ",
    "auto service New Jersey USA",
    "home auto service New Jersey",
    "mobile auto glass at home NJ",
    "mobile car key making New Jersey USA",
    "doorstep car service NJ",
    "NJ DMV paperwork services",
    "car title transfer New Jersey",
    "out of state car registration NJ",
    "auto body and paint New Jersey",
    "smart key fob programming NJ",
    "buy sell trade finance cars New Jersey",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BUSINESS.domain,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} — Complete Automotive Services Across New Jersey`,
    description:
      "DMV Services, Buy · Sell · Trade · Finance, Auto Body & Paint, Auto Glass & Car Key Making in New Jersey. Choose your service online and book straight on WhatsApp.",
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
      "20+ years serving New Jersey. DMV, Body & Paint, Auto Glass, Car Keys & Vehicle Sales/Finance. Book online via WhatsApp.",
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
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: BUSINESS.name,
      alternateName: BUSINESS.njName,
      url: BUSINESS.domain,
    },
    {
      "@context": "https://schema.org",
      "@type": "AutoRepair",
      name: BUSINESS.name,
      alternateName: BUSINESS.njName,
      url: BUSINESS.domain,
      image: `${BUSINESS.domain}/images/hero-auto-care.jpg`,
      telephone: BUSINESS.phoneTel,
      email: BUSINESS.email,
      areaServed: [
        {
          "@type": "State",
          name: "New Jersey",
        },
        ...NJ_REGIONS.flatMap((r) =>
          r.counties.map((county) => ({
            "@type": "AdministrativeArea",
            name: `${county}, New Jersey`,
          }))
        ),
      ],
      knowsAbout: [
        "At-Home and Mobile Automotive Services across New Jersey, USA",
        "Mobile Windshield Repair, OEM Auto Glass Replacement, and ADAS Calibration at Home or Office",
        "Mobile Laser Car Key Cutting, Smart Key Fob Programming, and Vehicle Lockout Assistance",
        "New Jersey DMV and MVC Vehicle Registration & Title Transfers",
        "Out-of-State Car Registration Transfers to New Jersey",
        "Pre-Owned Vehicle Sales, Trade-Ins, and Auto Financing",
        "Auto Body Repair, Collision Restoration, and Computerized Paint Matching",
      ],
      geo: {
        "@type": "GeoCoordinates",
        latitude: 40.0583,
        longitude: -74.4057,
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: BUSINESS.phoneTel,
        email: BUSINESS.email,
        contactType: "customer service",
        areaServed: "US-NJ",
        availableLanguage: ["English", "Hindi"],
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2"],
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
        name: "New Jersey Automotive Services",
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
    },
  ];

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-[#F8FAFC] font-sans text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContactButtons />
      </body>
    </html>
  );
}
