export interface BusinessHour {
  days: string;
  hours: string;
  isClosed?: boolean;
}

export interface CoreValue {
  title: string;
  description: string;
  icon: "shield" | "award" | "sparkles" | "users";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqGroup {
  id: string;
  category: string;
  subtitle: string;
  items: FaqItem[];
}

export interface NjRegionCoverage {
  region: string;
  tagline: string;
  counties: string[];
  majorAreas: string[];
}

export const BUSINESS = {
  name: "Kumar Auto Care USA",
  shortName: "Kumar Auto Care",
  njName: "Kumar Auto Care NJ",
  domain: "https://www.kumarautocareusa.com",
  phoneDisplay: "848-283-1221",
  phoneTel: "+18482831221",
  whatsappNumber: "18482831221",
  email: "kumarsunnynj@gmail.com",
  serviceArea: "New Jersey, USA",
  locationLabel: "Location: New Jersey, USA",
  serviceLocationBadge: "Service Location: New Jersey, USA · Home & Mobile Service",
  yearsExperience: "20+",
  heroTagline: "Your Trusted Automotive Service in New Jersey",
  servicesSubtitle: "Everything your vehicle needs — all in one place.",
  aboutSubtitle: "Serving New Jersey with integrity since day one",
  footerTagline:
    "Expert auto care you can trust — serving New Jersey with quality and integrity.",
  hours: [
    { days: "Monday – Friday", hours: "8:00 AM – 6:00 PM" },
    { days: "Saturday", hours: "9:00 AM – 4:00 PM" },
    { days: "Sunday", hours: "Closed", isClosed: true },
  ] as BusinessHour[],
  hoursCompact: "Mon–Fri: 8am–6pm | Sat: 9am–4pm | Sun: Closed",
  socials: {
    facebook: "https://www.facebook.com/share/1A6jgmAujq/",
    instagram: "https://www.instagram.com/kumar.auto.care.nj/",
  },
  aboutParagraphs: [
    "Kumar Auto Care USA was founded with a simple mission: provide New Jersey drivers with honest, high-quality automotive services at fair prices. We believe every customer deserves transparent communication, skilled workmanship, and a team that genuinely cares about their vehicle and safety.",
    "Kumar Auto Care NJ has over 20 years of automotive service experience in New Jersey. We are committed to providing friendly, reliable, and professional customer service.",
  ],
  coreValues: [
    {
      title: "Integrity",
      description:
        "We tell you what your vehicle needs — nothing more, nothing less.",
      icon: "shield",
    },
    {
      title: "Quality",
      description:
        "Every job is done right the first time, using quality parts and proven techniques.",
      icon: "award",
    },
    {
      title: "Convenience",
      description:
        "From DMV services to auto glass, we handle it all so you don't have to go anywhere else.",
      icon: "sparkles",
    },
    {
      title: "Community",
      description:
        "We're proud to serve our New Jersey neighbors and build lasting relationships.",
      icon: "users",
    },
  ] as CoreValue[],
  highlights: [
    { value: "20+", label: "Years in New Jersey, USA" },
    { value: "Home", label: "& Mobile NJ Service" },
    { value: "46+", label: "Auto & DMV Services" },
    { value: "21", label: "NJ Counties Covered" },
  ],
} as const;

export interface HomeServiceFeature {
  title: string;
  badge: string;
  description: string;
  categorySlug: string;
  bullets: string[];
}

export const HOME_SERVICES_OFFERED: HomeServiceFeature[] = [
  {
    title: "At-Home & Office Mobile Windshield & Auto Glass",
    badge: "We Come To Your Driveway",
    description:
      "Cracked windshield or shattered side window? Our technicians travel directly to your home, apartment, or workplace anywhere in New Jersey, USA for fast chip repairs and OEM glass replacements.",
    categorySlug: "auto-glass",
    bullets: [
      "Under-30-minute driveway rock chip & crack repair",
      "Full OEM / OEM-equivalent windshield & door glass installation",
      "Direct insurance claims assistance across New Jersey, USA",
    ],
  },
  {
    title: "Mobile Car Key Making, Smart Fobs & Lockout Help",
    badge: "On-Site Key Lab",
    description:
      "Lost your keys at home or locked out in New Jersey, USA? Avoid costly dealership towing — we cut laser keys, program push-to-start fobs, and provide fast lockout assistance right at your vehicle.",
    categorySlug: "car-key-making",
    bullets: [
      "On-site transponder & push-to-start smart key fob programming",
      "Precision laser key cutting & spare duplicate keys at home",
      "Emergency vehicle lockout assistance & broken key extraction",
    ],
  },
  {
    title: "Remote-First New Jersey DMV Paperwork Assistance",
    badge: "Skip NJ DMV Lines",
    description:
      "Start your NJ registration, car title transfer, out-of-state transfer, duplicate title, or license plate paperwork from the comfort of your home in New Jersey, USA via WhatsApp & phone guidance.",
    categorySlug: "dmv-services",
    bullets: [
      "Document pre-check from home so zero forms get rejected",
      "Out-of-state to New Jersey title & registration transfers",
      "New registrations, renewals, duplicate titles & NJ plates",
    ],
  },
  {
    title: "From-Home Collision & Paint Photo Estimates",
    badge: "Free Remote Estimate",
    description:
      "Request your free Auto Body & Paint estimate from home anywhere in New Jersey, USA via WhatsApp, coordinate insurance claims effortlessly, and schedule convenient repair drop-off or assistance.",
    categorySlug: "auto-body-paint",
    bullets: [
      "Fast WhatsApp estimate review from your home in NJ",
      "Computer-matched paint, bumper, dent & rust restoration",
      "Full insurance claim coordination for New Jersey drivers",
    ],
  },
  {
    title: "Home Consultation for Buying, Selling, Trade-In & Finance",
    badge: "Hassle-Free Appraisals",
    description:
      "Get a fair-market sale or trade-in evaluation and explore multi-lender auto financing or loan refinancing options right from home anywhere in New Jersey, USA.",
    categorySlug: "buy-sell-trade-finance",
    bullets: [
      "No-haggle vehicle selling & trade-in valuations from home",
      "All-credit auto loan & car refinancing consultation",
      "Inspected pre-owned vehicles with full history reports",
    ],
  },
];

export const NJ_REGIONS: NjRegionCoverage[] = [
  {
    region: "Central New Jersey",
    tagline:
      "Fast DMV paperwork, collision restoration, auto glass, smart keys, and pre-owned vehicles across Central NJ.",
    counties: [
      "Middlesex County",
      "Monmouth County",
      "Mercer County",
      "Somerset County",
      "Hunterdon County",
      "Union County",
      "Ocean County",
    ],
    majorAreas: [
      "Edison",
      "Woodbridge",
      "New Brunswick",
      "Piscataway",
      "Old Bridge",
      "East Brunswick",
      "Princeton",
      "Trenton",
      "Freehold",
      "Elizabeth",
      "Bridgewater",
      "Toms River",
    ],
  },
  {
    region: "Northern New Jersey",
    tagline:
      "Complete automotive care, out-of-state NJ registration transfers, key programming, and mobile glass support across North NJ.",
    counties: [
      "Bergen County",
      "Essex County",
      "Hudson County",
      "Passaic County",
      "Morris County",
      "Sussex County",
      "Warren County",
    ],
    majorAreas: [
      "Newark",
      "Jersey City",
      "Paterson",
      "Clifton",
      "Hackensack",
      "Fort Lee",
      "Hoboken",
      "Bayonne",
      "Morristown",
      "Parsippany",
      "Wayne",
      "East Orange",
    ],
  },
  {
    region: "Southern New Jersey",
    tagline:
      "Reliable vehicle sales & financing, title transfers, auto body & paint, and OEM glass solutions for South Jersey drivers.",
    counties: [
      "Burlington County",
      "Camden County",
      "Gloucester County",
      "Atlantic County",
      "Cumberland County",
      "Salem County",
      "Cape May County",
    ],
    majorAreas: [
      "Cherry Hill",
      "Camden",
      "Mount Laurel",
      "Burlington",
      "Deptford",
      "Washington Township",
      "Vineland",
      "Atlantic City",
      "Egg Harbor Township",
      "Marlton",
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "How does booking a service online via WhatsApp work?",
    answer:
      "Select any of our 5 service categories (DMV Services, Buy · Sell · Trade · Finance, Auto Body & Paint, Auto Glass, or Car Key Making), check one or more specific services you need, fill in your name, phone number, and optional vehicle info, and click 'Continue to WhatsApp'. Your request opens formatted and ready to send directly to 848-283-1221.",
  },
  {
    question: "Can I combine multiple services in one booking request?",
    answer:
      "Yes. On every category page (and on our /book page), you can select multiple services — such as Car Title Transfer + New License Plates, or Bumper Repair + Paint Matching — and send everything together in a single structured request.",
  },
  {
    question: "What areas of New Jersey do you serve and what are your hours?",
    answer:
      "Kumar Auto Care USA serves drivers across all 21 counties in New Jersey, USA. Our operating hours are Monday–Friday 8:00 AM – 6:00 PM and Saturday 9:00 AM – 4:00 PM (closed Sunday). Call or WhatsApp 848-283-1221 anytime to schedule an appointment.",
  },
  {
    question: "Do you work directly with insurance companies for Auto Body and Glass?",
    answer:
      "Yes. We coordinate directly with major insurance carriers for both collision/auto body repairs and windshield/auto glass claims. Many windshield repairs and replacements qualify for zero out-of-pocket cost depending on your coverage.",
  },
  {
    question: "How fast is windshield chip repair, and do you offer mobile service?",
    answer:
      "Most small windshield chip and crack repairs take under 30 minutes. If you cannot visit us, we also provide Mobile Glass Service at your home or workplace across New Jersey, plus ADAS camera recalibration for modern vehicles.",
  },
  {
    question: "Which vehicle makes and models do you accept?",
    answer:
      "All makes and models are welcome — domestic, foreign, luxury, and commercial vehicles — including sedans, coupes, SUVs, pickup trucks, and vans.",
  },
];

export const CATEGORIZED_FAQS: FaqGroup[] = [
  {
    id: "general",
    category: "Booking, Hours & General",
    subtitle: "How appointments, estimates, and WhatsApp requests work.",
    items: [
      FAQS[0],
      FAQS[1],
      FAQS[2],
      FAQS[5],
    ],
  },
  {
    id: "dmv",
    category: "New Jersey DMV Services",
    subtitle: "Registrations, title transfers, license plates, and out-of-state transfers.",
    items: [
      {
        question: "Can you transfer my out-of-state car registration to New Jersey?",
        answer:
          "Yes. Moving to New Jersey comes with strict MVC paperwork requirements. We process out-of-state vehicle title and registration transfers quickly and accurately so you avoid long lines and rejected forms.",
      },
      {
        question: "What if I lost or damaged my vehicle title?",
        answer:
          "We provide Lost Title & Duplicate Title Assistance, helping you prepare and process duplicate title applications properly so your ownership documentation stays intact.",
      },
      {
        question: "Do you handle license plates and old plate returns?",
        answer:
          "Yes. We assist with obtaining standard, personalized, and specialty license plates, replacing damaged plates, and properly surrendering/returning old NJ license plates.",
      },
    ],
  },
  {
    id: "sales-finance",
    category: "Buy · Sell · Trade · Finance",
    subtitle: "Pre-owned vehicles, trade-ins, auto loans, and refinancing.",
    items: [
      {
        question: "Do your pre-owned vehicles include a vehicle history report?",
        answer:
          "Yes. Every vehicle comes with a full vehicle history report and thorough inspection so you have complete transparency before making a purchase. Extended warranties are also available.",
      },
      {
        question: "Can I get financing if I have challenging credit, or refinance my current loan?",
        answer:
          "We offer flexible financing solutions across credit situations by working with multiple lenders, as well as car refinancing assistance to help lower your interest rate or monthly payment.",
      },
      {
        question: "Can I sell my car outright without buying another vehicle?",
        answer:
          "Absolutely. Whether you want a competitive trade-in credit toward your next vehicle or a straightforward fair-market offer to sell your current car with zero haggling, we handle both.",
      },
    ],
  },
  {
    id: "body-paint",
    category: "Auto Body & Paint",
    subtitle: "Collision repair, paint matching, dent removal, and insurance claims.",
    items: [
      {
        question: "How do you match my vehicle's factory paint color?",
        answer:
          "We use computer-aided color-matching technology and premium automotive finishes so repaired bumpers, fenders, doors, hoods, or full repaints blend seamlessly with your factory paint.",
      },
      {
        question: "Do you offer free estimates and Paintless Dent Repair (PDR)?",
        answer:
          "Yes! We provide free collision and auto body estimates, and offer Paintless Dent Repair (PDR) for minor dings and dents where the original factory paint has not cracked.",
      },
      FAQS[3],
    ],
  },
  {
    id: "glass",
    category: "Auto Glass & ADAS Calibration",
    subtitle: "Windshield repair, OEM replacements, ADAS cameras, and mobile service.",
    items: [
      FAQS[4],
      {
        question: "Why is ADAS calibration needed after a windshield replacement?",
        answer:
          "Modern vehicles mount lane-keeping, forward-collision, and adaptive cruise cameras directly behind the windshield. After glass replacement, we recalibrate your ADAS system so safety sensors remain accurate.",
      },
      {
        question: "Do you replace side windows and rear windshields too?",
        answer:
          "Yes. Beyond front windshields, we replace door glass, quarter glass, and heated rear windshields for cars, trucks, vans, and SUVs.",
      },
    ],
  },
  {
    id: "keys",
    category: "Car Key Making & Lockouts",
    subtitle: "Laser key cutting, smart fobs, transponders, and emergency lockouts.",
    items: [
      {
        question: "Can you program modern push-to-start smart key fobs and transponder keys?",
        answer:
          "Yes. We cut standard, laser-cut, and high-security keys and program transponder chips and push-to-start remote fobs to sync directly with your vehicle's immobilizer.",
      },
      {
        question: "What if I locked my keys inside my car or snapped a key in the lock?",
        answer:
          "We offer fast lockout assistance to safely get you back inside your vehicle, plus broken key extraction from ignitions or door cylinders without damaging your locks.",
      },
    ],
  },
];
