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
    { value: "20+", label: "Years Experience in NJ" },
    { value: "5", label: "Auto Service Divisions" },
    { value: "46+", label: "Individual Services" },
    { value: "All", label: "Makes & Models Welcome" },
  ],
} as const;

export const FAQS: FaqItem[] = [
  {
    question: "How does booking a service via WhatsApp work?",
    answer:
      "Simply choose any service category (such as DMV Services, Auto Body & Paint, Auto Glass, Car Key Making, or Buy · Sell · Trade · Finance), select the exact service(s) you need, enter your name, phone number, and optional vehicle details, and tap 'Continue to WhatsApp'. Your request opens pre-filled in WhatsApp straight to 848-283-1221 so our team can confirm quickly.",
  },
  {
    question: "Can I book more than one service at the same time?",
    answer:
      "Yes! Inside each category page, you can select one or multiple services — for example, Car Title Transfer plus New License Plates, or Bumper Repair plus Paint Matching — and send everything together in a single WhatsApp message.",
  },
  {
    question: "What areas do you serve and what are your hours?",
    answer:
      "Kumar Auto Care USA proudly serves drivers across New Jersey, USA. Our regular hours are Monday–Friday 8:00 AM – 6:00 PM and Saturday 9:00 AM – 4:00 PM (closed Sunday). Please call or message us on WhatsApp at 848-283-1221 for service information and appointments.",
  },
  {
    question: "Do you handle insurance claims for Auto Body and Auto Glass?",
    answer:
      "Yes. We work directly with major insurance providers to streamline claims for both collision/auto body repairs and windshield/auto glass services. Many windshield repairs and replacements may even be covered with zero out-of-pocket cost depending on your policy.",
  },
  {
    question: "How long does a typical windshield repair take?",
    answer:
      "Small windshield chips and cracks can usually be repaired in under 30 minutes to help stop them from spreading and restore structural integrity. We also provide full OEM/OEM-equivalent replacements, ADAS calibration, and mobile glass service.",
  },
  {
    question: "Which vehicles and models do you work with?",
    answer:
      "We welcome all makes and models — domestic, foreign, luxury, and commercial vehicles — including cars, trucks, vans, and SUVs.",
  },
];
