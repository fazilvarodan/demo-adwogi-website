"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AdwogiIcon from "../components/AdwogiIcon";

const Icon = AdwogiIcon;

const articles = [
  {
    topic: "performance",
    label: "Performance",
    date: "Nov 04, 2026",
    read: "6 min read",
    title: "How to Run High-Performing Google Ads Campaigns in the UAE",
    copy: "Structuring Search and Performance Max campaigns around buyer intent rather than broad clicks.",
    image: "/images/blog-2.jpg",
    alt: "Abstract light refraction",
  },
  {
    topic: "social",
    label: "Social Media",
    date: "Oct 22, 2026",
    read: "5 min read",
    title: "Social Media Strategies That Actually Build Brand Awareness",
    copy: "Why consistent editorial series outperform one-off viral posts for consumer brands.",
    image: "/images/blog-3.jpg",
    alt: "Creative studio camera rig",
  },
  {
    topic: "marketing",
    label: "Marketing",
    date: "Oct 10, 2026",
    read: "4 min read",
    title: "Turning Packaging & Brand Story Into Paid Social Hooks",
    copy: "How tactile brand visuals lower Meta CPMs and lift landing-page conversion rates.",
    image: "/images/campaign-3.jpg",
    alt: "Luxury skincare product photography",
  },
] as const;

export default function Insights() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [topic, setTopic] = useState("all");

  useEffect(() => {
    document.title = "adwogi — Insights | Digital Marketing Agency in Dubai";
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileOpen]);

  const visibleArticles = topic === "all" ? articles : articles.filter(article => article.topic === topic);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-gutter-md focus:py-gutter-sm focus:rounded-full focus:bg-accent focus:text-on-accent font-label text-label-lg">Skip to content</a>
      <div className="internal-page min-h-[1024px] flex flex-col">
        <main id="main" className="flex-1">
          <section className="bg-surface hero-dot-grid border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-lg">
              <div className="inline-flex self-start items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full border border-outline-variant bg-surface-container-lowest">
                <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                <span className="type-eyebrow uppercase text-on-surface">Insights • Strategy &amp; Growth</span>
              </div>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
                <h1 className="text-on-surface type-display-xl text-balance max-w-4xl">Playbooks, trends, and growth ideas.</h1>
                <p className="type-body-lg text-on-surface-variant max-w-md">Practical notes from our Dubai strategy desk on paid media, creative testing, and building durable brands.</p>
              </div>
              <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm" role="group" aria-label="Filter articles">
                {[
                  ["all", "All Topics"],
                  ["marketing", "Marketing"],
                  ["performance", "Performance"],
                  ["social", "Social Media"],
                ].map(([value, label]) => (
                  <button key={value} type="button" onClick={() => setTopic(value)} className={`px-gutter-md py-gutter-sm rounded-full type-mono-xs uppercase ${topic === value ? "bg-navy text-on-navy" : "border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"}`}>{label}</button>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
              {topic === "all" && (
                <article className="bg-surface border border-outline-variant rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                  <div className="relative lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-surface-container-low overflow-hidden">
                    <Image src="/images/blog-1.jpg" alt="Dubai skyline twilight" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
                  </div>
                  <div className="lg:col-span-7 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-md">
                      <div className="flex items-center gap-gutter-sm">
                        <span className="type-mono-xs uppercase px-gutter-sm py-gutter-xs rounded bg-accent text-on-accent">Featured</span>
                        <span className="type-metadata uppercase text-on-surface-variant">Nov 18, 2026 • 5 min read</span>
                      </div>
                      <h2 className="type-headline-lg text-on-surface">Digital Marketing in Dubai: Trends, Opportunities and What’s Next</h2>
                      <p className="type-body-md text-on-surface-variant">How UAE founders are combining short-form Arabic &amp; English creative with high-intent search funnels to cut acquisition costs in 2026.</p>
                    </div>
                    <Link href="/#contact" className="self-start inline-flex items-center gap-gutter-xs type-label-lg text-on-surface hover:underline">
                      <span>Discuss this playbook</span>
                      <Icon className="text-title-md">arrow_outward</Icon>
                    </Link>
                  </div>
                </article>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
                {visibleArticles.map(article => (
                  <article key={article.title} data-topic={article.topic} className="bg-surface border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between">
                    <div className="aspect-[16/10] bg-surface-container-low overflow-hidden relative">
                      <Image src={article.image} alt={article.alt} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                    </div>
                    <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                      <div className="flex items-center justify-between type-metadata text-on-surface-variant uppercase">
                        <span className="px-gutter-sm py-gutter-xs rounded bg-surface-container-low text-on-surface">{article.label}</span>
                        <span>{article.date}</span>
                      </div>
                      <h3 className="type-title-lg text-on-surface">{article.title}</h3>
                      <p className="type-body-md text-on-surface-variant">{article.copy}</p>
                    </div>
                    <div className="px-gutter-lg py-gutter-md border-t border-outline-variant type-metadata text-on-surface-variant">{article.read}</div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-surface py-section-sm">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
              <div className="bg-navy text-on-navy rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="type-eyebrow uppercase text-accent">Free Growth Plan</span>
                  <h2 className="type-headline-lg text-on-navy">Want a tailored growth audit for your website?</h2>
                </div>
                <Link href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent type-label-lg hover:bg-surface-container-lowest hover:text-on-surface transition-colors duration-150 shrink-0">
                  <span>Get Your Free Growth Plan</span>
                  <Icon className="text-title-md">arrow_outward</Icon>
                </Link>
              </div>
            </div>
          </section>
        </main>

      </div>
    </>
  );
}
