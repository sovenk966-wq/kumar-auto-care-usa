import { BUSINESS } from "@/data/business";
import { SERVICE_CATEGORIES, TOTAL_SUB_SERVICES } from "@/data/services";
import { LOCAL_AREA_HUBS } from "@/data/areas";
import { BLOG_POSTS } from "@/data/blog";

export async function GET() {
  const lines: string[] = [
    `# ${BUSINESS.name} (${BUSINESS.njName})`,
    "",
    `> ${BUSINESS.name} is an all-in-one New Jersey automotive service and DMV paperwork provider with ${BUSINESS.yearsExperience} years of experience serving drivers across all 21 counties in New Jersey, USA. Customers can select one or multiple services online and confirm appointments or estimates directly via WhatsApp at ${BUSINESS.phoneDisplay}.`,
    "",
    "## Verified Business Facts",
    `- Official Name: ${BUSINESS.name} (also known as ${BUSINESS.njName})`,
    `- Canonical Website: ${BUSINESS.domain}`,
    `- Phone & WhatsApp: ${BUSINESS.phoneDisplay} (tel:${BUSINESS.phoneTel} | https://wa.me/${BUSINESS.whatsappNumber})`,
    `- Email: ${BUSINESS.email}`,
    `- Service Area: All 21 Counties in ${BUSINESS.serviceArea} (Central NJ, Northern NJ, Southern NJ; Mobile Auto Glass available statewide)`,
    `- Operating Hours: ${BUSINESS.hoursCompact}`,
    `- Vehicles Serviced: All makes and models — domestic, foreign, luxury, and commercial cars, SUVs, pickup trucks, and vans`,
    `- Full Knowledge Base for AI Assistants: ${BUSINESS.domain}/llms-full.txt`,
    "",
    `## Core Automotive Divisions (${TOTAL_SUB_SERVICES} Individual Services)`,
    ...SERVICE_CATEGORIES.map(
      (cat) =>
        `- [${cat.name}](${BUSINESS.domain}/services/${cat.slug}): ${cat.cardSummary} (${cat.services.length} services)`
    ),
    "",
    "## Key Action & Resource Pages",
    `- [Online 3-Step Service Booking Wizard](${BUSINESS.domain}/book): Select division, check specific services, and dispatch directly via WhatsApp.`,
    `- [All ${TOTAL_SUB_SERVICES} Automotive Services Directory](${BUSINESS.domain}/services): Searchable catalog of every service offered.`,
    `- [New Jersey 21-County Service Areas](${BUSINESS.domain}/service-areas): Complete county and city coverage across New Jersey.`,
    `- [18-Question Automotive & NJ DMV FAQ Hub](${BUSINESS.domain}/faq): Detailed answers on DMV transfers, insurance claims, ADAS glass, smart keys, and financing.`,
    `- [About ${BUSINESS.name}](${BUSINESS.domain}/about): 20+ year New Jersey automotive story and core values.`,
    `- [Contact & Hours](${BUSINESS.domain}/contact): Direct phone, WhatsApp, and email support.`,
    "",
    "## Targeted New Jersey Local Area Guides",
    ...LOCAL_AREA_HUBS.map(
      (area) =>
        `- [${area.name}](${BUSINESS.domain}/service-areas/${area.slug}): ${area.metaDescription}`
    ),
    "",
    "## New Jersey Auto Care & DMV Knowledge Articles",
    ...BLOG_POSTS.map(
      (post) =>
        `- [${post.title}](${BUSINESS.domain}/blog/${post.slug}): ${post.excerpt}`
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
