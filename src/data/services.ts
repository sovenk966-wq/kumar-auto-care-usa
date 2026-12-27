export type CategoryIconName =
  | "file-check"
  | "car"
  | "spray-can"
  | "shield-check"
  | "key-round";

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  highlight?: string;
}

export interface ServiceCategory {
  slug: string;
  name: string;
  shortName: string;
  headline: string;
  subtitle: string;
  cardSummary: string;
  intro: string;
  image: string;
  imageAlt: string;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButtonText: string;
  badge: string;
  iconName: CategoryIconName;
  services: ServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "dmv-services",
    name: "DMV Services",
    shortName: "DMV Services",
    headline: "New Jersey DMV Services",
    subtitle: "We help with all your DMV paperwork!",
    cardSummary:
      "Title transfers, registrations, license plates, and all your DMV needs handled fast.",
    intro:
      "Skip the long lines and confusing paperwork. Kumar Auto Care USA handles all your DMV needs quickly and accurately, so you can get back on the road without the headache.",
    image: "/images/service-dmv.jpg",
    imageAlt:
      "Vehicle registration documents, modern car key fobs, and professional desk for New Jersey DMV paperwork services",
    ctaTitle: "Need DMV Help?",
    ctaSubtitle:
      "Select the DMV services you need above and send us your details on WhatsApp — we'll take care of the paperwork.",
    ctaButtonText: "Continue to WhatsApp",
    badge: "Skip The Lines",
    iconName: "file-check",
    services: [
      {
        id: "new-used-car-registration",
        name: "New & Used Car Registration",
        description:
          "We handle new and used car registration paperwork quickly and accurately, so you're always street-legal without the hassle.",
        highlight: "Most Popular",
      },
      {
        id: "out-of-state-vehicle-transfers",
        name: "Out-of-State Vehicle Transfers to New Jersey",
        description:
          "Moving to NJ? We process all the paperwork required to transfer your out-of-state vehicle registration into New Jersey.",
      },
      {
        id: "car-title-transfers",
        name: "Car Title Transfers",
        description:
          "Buying or selling a vehicle? We handle the title transfer paperwork from start to finish, ensuring a smooth and legal ownership change.",
        highlight: "Fast Process",
      },
      {
        id: "new-registration-renewal",
        name: "New Registration & Registration Renewal",
        description:
          "New registrations and renewals processed efficiently. We make sure your registration is always current.",
      },
      {
        id: "drivers-license-renewal",
        name: "Driver's License Renewal Assistance",
        description:
          "We assist with the paperwork and process for renewing your New Jersey driver's license quickly and correctly.",
      },
      {
        id: "new-replacement-license-plates",
        name: "New License Plates & Replacement Plates",
        description:
          "Standard, personalized, and specialty plates. We help you obtain or replace license plates with ease.",
      },
      {
        id: "return-old-license-plates",
        name: "Return Old License Plates",
        description:
          "We assist with the proper surrender and return of old license plates to the NJ DMV.",
      },
      {
        id: "vehicle-ownership-transfers",
        name: "Vehicle Ownership Transfers",
        description:
          "Transferring ownership of a vehicle? We handle all the required documentation to make the process smooth and legal.",
      },
      {
        id: "lost-duplicate-title",
        name: "Lost Title & Duplicate Title Assistance",
        description:
          "Lost or damaged title? We process duplicate title applications quickly so you're never without proper documentation.",
      },
      {
        id: "more-dmv-services",
        name: "And Many More DMV Services!",
        description:
          "Have a DMV need not listed here? Come in or give us a call — we handle a wide range of DMV paperwork and services.",
      },
    ],
  },
  {
    slug: "buy-sell-trade-finance",
    name: "Buy · Sell · Trade · Finance",
    shortName: "Buy / Sell / Finance",
    headline: "Buy · Sell · Trade · Finance",
    subtitle: "Your vehicle journey starts here",
    cardSummary:
      "Find your next vehicle or sell your current one. Flexible financing options available.",
    intro:
      "Whether you're looking to buy your dream car, sell your current vehicle, trade it in, or explore financing options — Kumar Auto Care USA makes the process simple, transparent, and stress-free.",
    image: "/images/service-buy-sell.jpg",
    imageAlt:
      "Modern silver SUV and dark charcoal sedan parked outside a clean glass automotive showroom at golden hour",
    ctaTitle: "Ready to Make a Move?",
    ctaSubtitle:
      "Choose what you're looking for and message us on WhatsApp to discuss buying, selling, trading, or financing your next vehicle.",
    ctaButtonText: "Continue to WhatsApp",
    badge: "Flexible Financing",
    iconName: "car",
    services: [
      {
        id: "buy-a-vehicle",
        name: "Buy a Vehicle",
        description:
          "Browse our inventory of quality pre-owned vehicles. Every car is inspected and ready to drive. We help you find the right vehicle at the right price.",
        highlight: "Inspected Cars",
      },
      {
        id: "sell-your-vehicle",
        name: "Sell Your Vehicle",
        description:
          "Get a fair market offer for your vehicle. We make selling simple — no haggling, no hassle. Just a straightforward, honest transaction.",
        highlight: "Fair Offer",
      },
      {
        id: "trade-in",
        name: "Trade-In",
        description:
          "Trade in your current vehicle toward the purchase of another. We offer competitive trade-in values and apply them directly to your next purchase.",
      },
      {
        id: "financing-options",
        name: "Financing Options",
        description:
          "Flexible financing solutions for all credit situations. We work with multiple lenders to find you the best rates and terms that fit your budget.",
        highlight: "All Credit Welcome",
      },
      {
        id: "vehicle-history-reports",
        name: "Vehicle History Reports",
        description:
          "Every vehicle comes with a full history report so you know exactly what you're buying — no surprises.",
      },
      {
        id: "extended-warranties",
        name: "Extended Warranties",
        description:
          "Protect your investment with extended warranty options. Drive with confidence knowing you're covered.",
      },
      {
        id: "car-refinancing-assistance",
        name: "Car Refinancing Assistance",
        description:
          "Help customers refinance their existing auto loans and explore better interest rates and monthly payment options.",
      },
      {
        id: "auto-loan-assistance",
        name: "Auto Loan Assistance",
        description:
          "Help customers explore auto loan options for purchasing new and used vehicles.",
      },
      {
        id: "new-used-car-sales",
        name: "New & Used Car Sales",
        description:
          "Assist customers with buying quality new and used vehicles at competitive prices.",
      },
      {
        id: "all-makes-models-sales",
        name: "All Makes & Models Welcome",
        description:
          "We assist customers with buying, selling, trading, and financing vehicles of all makes and models.",
      },
    ],
  },
  {
    slug: "auto-body-paint",
    name: "Auto Body & Paint",
    shortName: "Body & Paint",
    headline: "Professional Auto Body & Paint Services",
    subtitle: "Restore your vehicle to showroom condition",
    cardSummary:
      "Collision repair, dent removal, and precision paint matching to restore your vehicle.",
    intro:
      "From minor dents to major collision damage, our skilled technicians use the latest tools and techniques to restore your vehicle's appearance and structural integrity.",
    image: "/images/service-body-paint.jpg",
    imageAlt:
      "Freshly painted mirror-gloss crimson metallic car panel inside a modern auto body and paint studio",
    ctaTitle: "Damaged Vehicle? Get a Free Estimate",
    ctaSubtitle:
      "Select the repairs you need and send your details via WhatsApp. We'll get your vehicle looking like new.",
    ctaButtonText: "Get Free Estimate on WhatsApp",
    badge: "Free Estimates",
    iconName: "spray-can",
    services: [
      {
        id: "collision-repair",
        name: "Collision Repair",
        description:
          "Expert repair of collision damage — frame straightening, panel replacement, and structural restoration to manufacturer specifications.",
        highlight: "Free Estimate",
      },
      {
        id: "dent-removal",
        name: "Dent Removal",
        description:
          "Paintless dent repair (PDR) for minor dents and dings, preserving your original factory paint finish.",
      },
      {
        id: "paint-matching-refinishing",
        name: "Paint Matching & Refinishing",
        description:
          "Computer-aided color matching ensures a seamless blend with your vehicle's original paint. We use premium automotive paints for a lasting finish.",
        highlight: "Color Matched",
      },
      {
        id: "bumper-repair-replacement",
        name: "Bumper Repair & Replacement",
        description:
          "Cracked, scratched, or broken bumpers repaired or replaced and painted to match your vehicle perfectly.",
      },
      {
        id: "rust-repair",
        name: "Rust Repair",
        description:
          "Surface and structural rust treated and repaired before it spreads. We restore affected panels and apply protective coatings.",
      },
      {
        id: "insurance-claims-assistance",
        name: "Insurance Claims Assistance",
        description:
          "We work directly with your insurance company to streamline the claims process and get your vehicle repaired quickly.",
        highlight: "Insurance Accepted",
      },
      {
        id: "complete-auto-body-repair",
        name: "Complete Auto Body Repair",
        description:
          "Full-service auto body repair for all types of damage — from minor scrapes to major structural work, we restore your vehicle inside and out.",
      },
      {
        id: "faded-peeling-paint-repair",
        name: "Faded or Peeling Paint Repair",
        description:
          "We restore faded, oxidized, or peeling paint to bring back your vehicle's original shine and protect it from further damage.",
      },
      {
        id: "full-car-painting-services",
        name: "Full Car Painting Services",
        description:
          "Complete vehicle repaints using premium automotive paint for a flawless, showroom-quality finish on any make or model.",
      },
      {
        id: "fender-repair-painting",
        name: "Fender Repair & Painting",
        description:
          "Dented, cracked, or damaged fenders repaired and painted to match your vehicle's original color perfectly.",
      },
      {
        id: "door-hood-trunk-repairs",
        name: "Door, Hood & Trunk Repairs",
        description:
          "We repair and repaint doors, hoods, and trunks damaged by collisions, dents, or rust — restoring both function and appearance.",
      },
      {
        id: "full-body-restoration",
        name: "Full Body Restoration Services",
        description:
          "Complete body restoration for older or heavily damaged vehicles — bringing them back to like-new condition from the ground up.",
      },
      {
        id: "scratch-removal",
        name: "Scratch Removal",
        description:
          "Professional scratch removal and touch-up services to eliminate surface scratches and restore a clean, smooth finish.",
      },
      {
        id: "all-makes-models-body",
        name: "All Makes & Models Welcome",
        description:
          "We service all makes and models — domestic, foreign, luxury, and commercial vehicles. No job is too big or too small.",
      },
    ],
  },
  {
    slug: "auto-glass",
    name: "Auto Glass Repair & Replacement",
    shortName: "Auto Glass",
    headline: "Auto Glass Repair & Replacement",
    subtitle: "Clear vision. Safe driving.",
    cardSummary:
      "Windshield repair, full replacements, and side/rear glass for all makes and models.",
    intro:
      "A cracked or damaged windshield is more than an eyesore — it's a safety hazard. Our certified technicians provide fast, professional auto glass services for all makes and models.",
    image: "/images/service-auto-glass.jpg",
    imageAlt:
      "Automotive glass technician precision-installing a crystal-clear windshield on a modern SUV inside a bright service bay",
    ctaTitle: "Cracked Windshield?",
    ctaSubtitle:
      "Don't wait — pick your glass service and message us on WhatsApp for a fast, professional repair or replacement.",
    ctaButtonText: "Continue to WhatsApp",
    badge: "Mobile Service Available",
    iconName: "shield-check",
    services: [
      {
        id: "windshield-repair",
        name: "Windshield Repair",
        description:
          "Small chips and cracks repaired quickly before they spread. Most repairs take under 30 minutes and restore structural integrity.",
        highlight: "Under 30 Mins",
      },
      {
        id: "windshield-replacement",
        name: "Windshield Replacement",
        description:
          "Full windshield replacements using OEM or OEM-equivalent glass, installed with precision and proper adhesive curing time.",
        highlight: "OEM Quality",
      },
      {
        id: "side-rear-glass",
        name: "Side & Rear Glass",
        description:
          "Door glass, quarter glass, and rear windshield replacement for all vehicle types including cars, trucks, and SUVs.",
      },
      {
        id: "adas-calibration",
        name: "ADAS Calibration",
        description:
          "Modern vehicles with Advanced Driver Assistance Systems require camera recalibration after windshield replacement. We handle this critical step.",
      },
      {
        id: "mobile-glass-service",
        name: "Mobile Glass Service",
        description:
          "Can't come to us? We offer mobile glass repair and replacement at your home or workplace for added convenience.",
        highlight: "We Come To You",
      },
      {
        id: "auto-glass-insurance-claims",
        name: "Insurance Claims",
        description:
          "We work with all major insurance providers. Many windshield repairs and replacements are covered with zero out-of-pocket cost to you.",
      },
    ],
  },
  {
    slug: "car-key-making",
    name: "Car Key Making",
    shortName: "Car Key Making",
    headline: "Car Key Making",
    subtitle: "Lost your keys? We've got you covered.",
    cardSummary:
      "Key cutting, transponder programming, key fobs, and lockout assistance.",
    intro:
      "Locked out or need a spare? Kumar Auto Care USA provides professional car key cutting, programming, and lockout services for virtually all vehicle makes and models.",
    image: "/images/service-car-keys.jpg",
    imageAlt:
      "Precision laser-cut car keys, smart push-to-start key fobs, and diagnostic programming tablet on a dark workbench",
    ctaTitle: "Need a Key Right Now?",
    ctaSubtitle:
      "Select the key service you need and reach us directly on WhatsApp for fast, professional assistance at a fair price.",
    ctaButtonText: "Continue to WhatsApp",
    badge: "Fast Lockout Help",
    iconName: "key-round",
    services: [
      {
        id: "key-cutting",
        name: "Key Cutting",
        description:
          "Precision key cutting for standard, laser-cut, and high-security keys. We cut keys for cars, trucks, vans, and SUVs.",
        highlight: "Laser Cut",
      },
      {
        id: "transponder-key-programming",
        name: "Transponder Key Programming",
        description:
          "Modern vehicles use transponder chips for security. We program transponder keys to communicate with your vehicle's immobilizer system.",
      },
      {
        id: "key-fob-programming",
        name: "Key Fob Programming",
        description:
          "Remote key fob replacement and programming for keyless entry, remote start, and push-button ignition systems.",
        highlight: "Smart Fobs",
      },
      {
        id: "duplicate-keys",
        name: "Duplicate Keys",
        description:
          "Get a spare key made before you need one. We recommend having at least one backup key for every vehicle.",
      },
      {
        id: "lockout-assistance",
        name: "Lockout Assistance",
        description:
          "Locked your keys inside? Our team provides fast lockout assistance to get you back in your vehicle safely.",
        highlight: "Urgent Help",
      },
      {
        id: "broken-key-extraction",
        name: "Broken Key Extraction",
        description:
          "Key snapped in the ignition or door lock? We safely extract broken keys without damaging your lock cylinder.",
      },
    ],
  },
];

export const TOTAL_SUB_SERVICES = SERVICE_CATEGORIES.reduce(
  (sum, cat) => sum + cat.services.length,
  0
);

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getAllServicesFlat() {
  return SERVICE_CATEGORIES.flatMap((category) =>
    category.services.map((service) => ({
      ...service,
      categorySlug: category.slug,
      categoryName: category.name,
      categoryShortName: category.shortName,
    }))
  );
}
