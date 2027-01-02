import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  ArrowRight,
  Calendar,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { buildGeneralSmsUrl, buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Guide Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      url: `${BUSINESS.domain}/blog/${post.slug}`,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 900,
          alt: post.imageAlt,
        },
      ],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(
    0,
    3
  );

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      articleBody: post.quickAnswer,
      image: `${BUSINESS.domain}${post.image}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: {
        "@type": "Organization",
        name: BUSINESS.name,
        url: BUSINESS.domain,
      },
      publisher: {
        "@type": "AutoRepair",
        name: BUSINESS.name,
        url: BUSINESS.domain,
        telephone: BUSINESS.phoneTel,
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${BUSINESS.domain}/blog/${post.slug}`,
      },
      about: {
        "@type": "Service",
        name: post.categoryName,
        areaServed: post.targetAreaLabel,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#geo-quick-answer", "h1"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: BUSINESS.domain,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "NJ Auto & DMV Guides",
          item: `${BUSINESS.domain}/blog`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: `${BUSINESS.domain}/blog/${post.slug}`,
        },
      ],
    },
    ...(post.faqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <div className="pb-24 md:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Article Header */}
      <section className="bg-grid-slate border-b border-slate-200 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500"
          >
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/blog" className="hover:text-slate-900">
              Guides
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="truncate text-blue-700">{post.categoryName}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
            <Link
              href={`/services/${post.categorySlug}`}
              className="rounded-full bg-blue-50 px-3 py-1 text-blue-700 ring-1 ring-blue-100 hover:bg-blue-100"
            >
              {post.categoryName}
            </Link>
            <span className="inline-flex items-center gap-1 text-slate-600">
              <MapPin className="h-3.5 w-3.5 text-blue-700" />
              {post.targetAreaLabel}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
            {post.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
            <span>By {BUSINESS.name} Editorial Team</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              Updated {post.updatedAt}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>

          {/* Immediate Above-the-Fold Call & Quote Conversion Bar for Search Visitors */}
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-sm font-extrabold text-slate-950 sm:text-base">
                Need {post.categoryName} in New Jersey Today?
              </p>
              <p className="text-xs text-slate-600">
                Speak directly with our NJ team — fast estimates &amp; mobile
                service available.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 text-xs font-extrabold text-white shadow-sm hover:bg-blue-800 sm:text-sm"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={buildGeneralSmsUrl(
                  `Hello ${BUSINESS.name}, I saw your ${post.categoryName} guide and need help in New Jersey.`
                )}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-extrabold text-slate-900 hover:border-blue-300"
              >
                Text / SMS
              </a>
              <Link
                href={`/services/${post.categorySlug}#booking-flow`}
                className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-[#0B1220] px-3.5 text-xs font-extrabold text-white hover:bg-slate-800"
              >
                <span>Book Online</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-4xl space-y-8 px-4 pt-8 sm:px-6 lg:px-8">
        {/* Featured Photo */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#0B1220] p-2 shadow-md">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 860px"
              className="object-cover"
            />
          </div>
        </div>

        {/* GEO / AI Direct Quick-Answer Summary Card */}
        <section
          id="geo-quick-answer"
          aria-label="Quick Summary Answer"
          className="rounded-3xl border border-blue-200 bg-blue-50/70 p-6 sm:p-7"
        >
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700">
            <Sparkles className="h-4 w-4" />
            <span>Quick Summary · New Jersey Driver Takeaway</span>
          </div>
          <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-900 sm:text-base">
            {post.quickAnswer}
          </p>

          <ul className="mt-4 space-y-2 border-t border-blue-200/70 pt-4">
            {post.keyTakeaways.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-xs font-semibold text-slate-800 sm:text-sm"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Structured Comparison / Reference Table (Featured Snippet + AI Ready) */}
        {post.table && (
          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xs">
            <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
              <h2 className="font-display text-base font-extrabold text-slate-950 sm:text-lg">
                {post.table.caption}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-white text-slate-700">
                    {post.table.headers.map((header) => (
                      <th
                        key={header}
                        className="px-5 py-3.5 font-display font-bold"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {post.table.rows.map((row) => (
                    <tr key={row[0]} className="hover:bg-slate-50/70">
                      {row.map((cell, idx) => (
                        <td
                          key={cell}
                          className={`px-5 py-3.5 leading-relaxed ${
                            idx === 0
                              ? "font-bold text-slate-950"
                              : "text-slate-600"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Main Content Sections */}
        {post.sections.map((section) => (
          <section
            key={section.heading}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8"
          >
            <h2 className="font-display text-xl font-extrabold text-slate-950 sm:text-2xl">
              {section.heading}
            </h2>
            <div className="mt-3.5 space-y-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {section.bullets && (
              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-800 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {/* Direct Category Booking Conversion Card */}
        <section className="rounded-3xl bg-[#0B1220] p-7 text-white sm:p-9">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-400">
            Book Online in 60 Seconds
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold sm:text-3xl">
            Need {post.categoryName} in New Jersey?
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            Open our {post.categoryName} division to select the exact service(s)
            you need and dispatch your formatted request straight to{" "}
            {BUSINESS.phoneDisplay} on WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-extrabold text-white hover:bg-blue-500"
            >
              <Phone className="h-4 w-4" />
              <span>Call {BUSINESS.phoneDisplay} Now</span>
            </a>
            <Link
              href={`/services/${post.categorySlug}#booking-flow`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-slate-950"
            >
              <span>Select {post.categoryName}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 text-sm font-bold text-white hover:bg-white/20"
            >
              <WhatsAppIcon className="h-4.5 w-4.5 text-blue-400" />
              <span>WhatsApp</span>
            </a>
          </div>
        </section>

        {/* Article FAQs */}
        {post.faqs.length > 0 && (
          <section>
            <h2 className="mb-4 font-display text-xl font-extrabold text-slate-950 sm:text-2xl">
              Common Questions About {post.categoryName}
            </h2>
            <FaqAccordion items={post.faqs} />
          </section>
        )}

        {/* Related Guides */}
        <section className="border-t border-slate-200 pt-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-xl font-extrabold text-slate-950">
              More New Jersey Auto &amp; DMV Guides
            </h2>
            <Link
              href="/blog"
              className="text-xs font-bold text-blue-700 hover:underline sm:text-sm"
            >
              All Guides →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-all hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                    {rel.categoryName}
                  </span>
                  <h3 className="mt-1.5 font-display text-sm font-extrabold leading-snug text-slate-950 group-hover:text-blue-700">
                    {rel.title}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                  <span>Read Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
