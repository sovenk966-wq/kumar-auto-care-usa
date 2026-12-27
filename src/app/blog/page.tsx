import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, ChevronRight, Clock, MapPin } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { BLOG_POSTS } from "@/data/blog";
import { LOCAL_AREA_HUBS } from "@/data/areas";

export const metadata: Metadata = {
  title: "New Jersey Auto Care, DMV, Auto Glass & Car Key Guides",
  description: `Local New Jersey automotive guides and tips from ${BUSINESS.name}: out-of-state NJ DMV title & registration transfers, ADAS windshield replacement, collision paint matching, smart car keys, and auto financing across all 21 NJ counties.`,
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogIndexPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${BUSINESS.name} — New Jersey Automotive & DMV Guides`,
    description:
      "Expert automotive care, NJ DMV paperwork, auto glass, collision repair, smart key programming, and pre-owned car buying guides for New Jersey drivers.",
    url: `${BUSINESS.domain}/blog`,
    publisher: {
      "@type": "AutoRepair",
      name: BUSINESS.name,
      url: BUSINESS.domain,
      telephone: BUSINESS.phoneTel,
    },
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      url: `${BUSINESS.domain}/blog/${post.slug}`,
      image: `${BUSINESS.domain}${post.image}`,
    })),
  };

  const featuredPost = BLOG_POSTS[0];
  const remainingPosts = BLOG_POSTS.slice(1);

  return (
    <div className="pb-24 md:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      {/* Header */}
      <section className="bg-grid-slate border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500"
          >
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-blue-700">NJ Auto &amp; DMV Guides</span>
          </nav>

          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            New Jersey Driver Resource Center
          </span>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            NJ Auto Care &amp; DMV Service Guides
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Practical, local checklists on New Jersey title &amp; registration
            transfers, mobile windshield &amp; ADAS calibration, computerized
            collision paint matching, smart car keys, and vehicle financing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-12 px-4 pt-10 sm:px-6 lg:px-8 lg:pt-12">
        {/* Featured Article Card */}
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-sm transition-all hover:border-blue-300 hover:shadow-xl lg:grid-cols-12 lg:items-center lg:gap-8"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-900 lg:col-span-6">
            <Image
              src={featuredPost.image}
              alt={featuredPost.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="p-4 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700 ring-1 ring-blue-100">
                Featured Guide · {featuredPost.categoryName}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-blue-700" />
                {featuredPost.targetAreaLabel}
              </span>
            </div>

            <h2 className="mt-3.5 font-display text-2xl font-extrabold leading-snug text-slate-950 transition-colors group-hover:text-blue-700 sm:text-3xl">
              {featuredPost.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {featuredPost.excerpt}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  Updated {featuredPost.updatedAt}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {featuredPost.readTime}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-blue-700">
                <span>Read Full Guide</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </Link>

        {/* All Remaining Guides Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {remainingPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-2.5 shadow-2xs transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-900">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 rounded-full bg-[#0B1220]/85 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                  {post.categoryName}
                </div>
              </div>

              <div className="flex flex-1 flex-col px-3.5 pb-3 pt-4">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span>{post.targetAreaLabel}</span>
                </span>

                <h2 className="mt-2 font-display text-lg font-extrabold leading-snug text-slate-950 transition-colors group-hover:text-blue-700">
                  {post.title}
                </h2>
                <p className="mt-2 flex-1 line-clamp-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {post.excerpt}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold">
                  <span className="text-slate-400">{post.readTime}</span>
                  <span className="inline-flex items-center gap-1 text-blue-700">
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Regional Area Hubs Cross-Links Card */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            Local Coverage Hubs
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-950">
            Browse Services by New Jersey Area
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LOCAL_AREA_HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`/service-areas/${hub.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-bold text-slate-900 transition-all hover:border-blue-300 hover:bg-white hover:text-blue-700"
              >
                <span>{hub.name}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-blue-700 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
