import {
  BUSINESS,
  CATEGORIZED_FAQS,
  HOME_SERVICES_OFFERED,
  NJ_REGIONS,
} from "@/data/business";
import { SERVICE_CATEGORIES, TOTAL_SUB_SERVICES } from "@/data/services";
import { LOCAL_AREA_HUBS } from "@/data/areas";
import { BLOG_POSTS } from "@/data/blog";

export async function GET() {
  const sections: string[] = [
    `# ${BUSINESS.name} — Complete AI & Search Knowledge Profile`,
    "",
    `Canonical Domain: ${BUSINESS.domain}`,
    `Service Location: New Jersey, USA (Statewide Home, Driveway, Office & Mobile Service across all 21 NJ Counties)`,
    `Phone / WhatsApp: ${BUSINESS.phoneDisplay} (https://wa.me/${BUSINESS.whatsappNumber})`,
    `Email: ${BUSINESS.email}`,
    `Coverage: All 21 Counties in ${BUSINESS.serviceArea}`,
    `Experience: ${BUSINESS.yearsExperience} Years in New Jersey`,
    `Hours: ${BUSINESS.hoursCompact}`,
    "",
    "## Executive Summary",
    ...BUSINESS.aboutParagraphs,
    "",
    `## Home & Mobile Auto Services in New Jersey, USA (${BUSINESS.domain}/home-service)`,
    ...HOME_SERVICES_OFFERED.flatMap((hs) => [
      `### ${hs.title} (${hs.badge})`,
      hs.description,
      ...hs.bullets.map((b) => `- ${b}`),
      "",
    ]),
    "",
    `## Complete Catalog of ${TOTAL_SUB_SERVICES} Automotive & NJ DMV Services`,
    ...SERVICE_CATEGORIES.flatMap((cat) => [
      "",
      `### ${cat.name} (${BUSINESS.domain}/services/${cat.slug})`,
      cat.intro,
      ...cat.services.map((s) => `- **${s.name}**: ${s.description}`),
    ]),
    "",
    "## New Jersey Regional & 21-County Coverage",
    ...NJ_REGIONS.flatMap((r) => [
      "",
      `### ${r.region}`,
      r.tagline,
      `- Counties: ${r.counties.join(", ")}`,
      `- Major Cities Served: ${r.majorAreas.join(", ")}`,
    ]),
    "",
    "## Hyper-Local New Jersey Hub Summaries",
    ...LOCAL_AREA_HUBS.flatMap((area) => [
      "",
      `### ${area.name} (${BUSINESS.domain}/service-areas/${area.slug})`,
      area.keyTakeaway,
      `- Cities: ${area.cities.join(", ")}`,
      `- Major Corridors: ${area.corridors.join(", ")}`,
    ]),
    "",
    "## Frequently Asked Questions (Verified Answers)",
    ...CATEGORIZED_FAQS.flatMap((group) => [
      "",
      `### ${group.category}`,
      ...group.items.flatMap((item) => [
        `**Q: ${item.question}**`,
        `A: ${item.answer}`,
        "",
      ]),
    ]),
    "## Detailed New Jersey Automotive Guides",
    ...BLOG_POSTS.flatMap((post) => [
      "",
      `### ${post.title} (${BUSINESS.domain}/blog/${post.slug})`,
      `Target Area: ${post.targetAreaLabel}`,
      `Summary Answer: ${post.quickAnswer}`,
    ]),
    "",
    "## Important Disclosure",
    `${BUSINESS.name} is an independent private automotive service and DMV documentation assistance provider in New Jersey and is not a government branch of the NJ MVC.`,
    "",
  ];

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
