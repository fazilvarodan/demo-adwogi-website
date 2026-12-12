"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const Icon = ({ children, className = "" }: { children: string; className?: string }) => (
  <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{children}</span>
);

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
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    document.title = "AdWogi — Insights | Digital Marketing Agency in Dubai";
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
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
        <header className="sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl h-20 flex items-center justify-between gap-gutter-lg">
            <Link href="/" className="inline-flex items-center shrink-0" aria-label="AdWogi home">
              <Image src="/images/logo-1.png" alt="AdWogi" width={180} height={56} className="h-7 w-auto" />
            </Link>
            <button type="button" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen} aria-controls="mobile-nav" onClick={() => setMobileOpen(value => !value)} className="hamburger-button lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant text-on-surface hover:border-primary">
              <span className="hamburger-icon" aria-hidden="true" />
            </button>
            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-gutter-xl flex-1 justify-end">
              <Link href="/" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">Home</Link>
              <Link href="/about-us" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">About Us</Link>
              <Link href="/#services" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">Services</Link>
              <Link href="/our-work" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">Our Work</Link>
              <Link href="/insights" aria-current="page" className="font-label text-label-lg text-on-surface border-b-2 border-accent pb-1">Insights</Link>
              <Link href="/#contact" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">Contact</Link>
              <Link href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-150 whitespace-nowrap">
                <span>Book a Strategy Call</span>
                <Icon className="text-title-md">arrow_outward</Icon>
              </Link>
            </nav>
          </div>
          {mobileOpen && (
            <div id="mobile-nav" className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-gutter-lg py-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <Link onClick={() => setMobileOpen(false)} href="/" className="font-label text-label-lg text-on-surface-variant py-gutter-xs border-b border-outline-variant">Home</Link>
                <Link onClick={() => setMobileOpen(false)} href="/about-us" className="font-label text-label-lg text-on-surface-variant py-gutter-xs border-b border-outline-variant">About Us</Link>
                <div className="border-b border-outline-variant pb-gutter-xs">
                  <button type="button" aria-expanded={servicesOpen} aria-controls="mobile-services" onClick={() => setServicesOpen(v => !v)} className="w-full flex items-center justify-between font-label text-label-lg text-on-surface py-gutter-xs">
                    <span>Services</span><Icon className={`text-title-md transition-transform ${servicesOpen ? "rotate-180" : ""}`}>expand_more</Icon>
                  </button>
                  {servicesOpen && <div id="mobile-services" className="flex flex-col gap-gutter-xs pb-gutter-sm">
                    {[
                      ["Performance Marketing", "/services/performance-marketing"],
                      ["Social Media Marketing", "/services/social-media-marketing"],
                      ["Branding & Identity", "/services/branding-identity"],
                      ["Video & Motion Graphics", "/services/video-motion-graphics"],
                    ].map(([title, href]) => (
                      <Link key={title} onClick={() => { setServicesOpen(false); setMobileOpen(false); }} href={href} className="pl-gutter-md font-body text-body-md text-on-surface-variant py-gutter-xs">{title}</Link>
                    ))}
                  </div>}
                </div>
                <Link onClick={() => setMobileOpen(false)} href="/our-work" className="font-label text-label-lg text-on-surface-variant py-gutter-xs border-b border-outline-variant">Our Work</Link>
                <Link onClick={() => setMobileOpen(false)} href="/insights" className="font-label text-label-lg text-on-surface py-gutter-xs border-b border-outline-variant">Insights</Link>
                <Link onClick={() => setMobileOpen(false)} href="/#contact" className="font-label text-label-lg text-on-surface-variant py-gutter-xs border-b border-outline-variant">Contact</Link>
              </div>
            </div>
          )}
        </header>

        <main id="main" className="flex-1">
          <section className="bg-surface hero-dot-grid border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-lg">
              <div className="inline-flex self-start items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full border border-outline-variant bg-surface-container-lowest">
                <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                <span className="font-mono text-mono-sm uppercase text-on-surface">Insights • Strategy &amp; Growth</span>
              </div>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
                <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance max-w-4xl">Playbooks, trends, and growth ideas.</h1>
                <p className="font-body text-body-lg text-on-surface-variant max-w-md">Practical notes from our Dubai strategy desk on paid media, creative testing, and building durable brands.</p>
              </div>
              <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm" role="group" aria-label="Filter articles">
                {[
                  ["all", "All Topics"],
                  ["marketing", "Marketing"],
                  ["performance", "Performance"],
                  ["social", "Social Media"],
                ].map(([value, label]) => (
                  <button key={value} type="button" onClick={() => setTopic(value)} className={`px-gutter-md py-gutter-sm rounded-full font-mono text-mono-xs uppercase ${topic === value ? "bg-navy text-on-navy" : "border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"}`}>{label}</button>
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
                        <span className="font-mono text-mono-xs uppercase px-gutter-sm py-gutter-xs rounded bg-accent text-on-accent">Featured</span>
                        <span className="font-mono text-mono-xs uppercase text-on-surface-variant">Nov 18, 2026 • 5 min read</span>
                      </div>
                      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Digital Marketing in Dubai: Trends, Opportunities and What’s Next</h2>
                      <p className="font-body text-body-md text-on-surface-variant">How UAE founders are combining short-form Arabic &amp; English creative with high-intent search funnels to cut acquisition costs in 2026.</p>
                    </div>
                    <Link href="/#contact" className="self-start inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface hover:underline">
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
                      <div className="flex items-center justify-between font-mono text-mono-xs text-on-surface-variant uppercase">
                        <span className="px-gutter-sm py-gutter-xs rounded bg-surface-container-low text-on-surface">{article.label}</span>
                        <span>{article.date}</span>
                      </div>
                      <h3 className="font-title text-title-lg text-on-surface">{article.title}</h3>
                      <p className="font-body text-body-md text-on-surface-variant">{article.copy}</p>
                    </div>
                    <div className="px-gutter-lg py-gutter-md border-t border-outline-variant font-mono text-mono-xs text-on-surface-variant">{article.read}</div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-surface py-section-sm">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
              <div className="bg-navy text-on-navy rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase text-accent">Free Growth Plan</span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-navy">Want a tailored growth audit for your website?</h2>
                </div>
                <Link href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-surface-container-lowest hover:text-on-surface transition-colors duration-150 shrink-0">
                  <span>Get Your Free Growth Plan</span>
                  <Icon className="text-title-md">arrow_outward</Icon>
                </Link>
              </div>
            </div>
          </section>
        </main>

        <footer className="bg-navy text-on-navy border-t border-navy-container pt-section-sm pb-gutter-xl overflow-hidden">
          <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl">
              <div className="flex flex-col gap-gutter-md">
                <Link href="/" className="inline-flex items-center shrink-0" aria-label="AdWogi home">
                  <Image src="/images/logo-5.png" alt="AdWogi" width={180} height={56} className="h-7 w-auto brightness-0 invert" />
                </Link>
                <p className="font-body text-body-md text-on-navy-variant text-balance">Digital marketing agency in Dubai, UAE.</p>
              </div>
              <div className="flex flex-col gap-gutter-md">
                <h4 className="font-mono text-mono-sm uppercase text-accent">Navigate</h4>
                <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant">
                  <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
                  <li><Link href="/about-us" className="hover:text-accent transition-colors">About Us</Link></li>
                  <li><Link href="/our-work" className="hover:text-accent transition-colors">Our Work</Link></li>
                  <li><Link href="/insights" className="text-on-navy">Insights</Link></li>
                </ul>
              </div>
              <div className="flex flex-col gap-gutter-md">
                <h4 className="font-mono text-mono-sm uppercase text-accent">Services</h4>
                <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant">
                  <li><Link href="/#services" className="hover:text-accent transition-colors">Performance Marketing</Link></li>
                  <li><Link href="/#services" className="hover:text-accent transition-colors">Social Media Marketing</Link></li>
                  <li><Link href="/#services" className="hover:text-accent transition-colors">Branding &amp; Identity</Link></li>
                  <li><Link href="/#services" className="hover:text-accent transition-colors">Video &amp; Motion Graphics</Link></li>
                </ul>
              </div>
              <div className="flex flex-col gap-gutter-md">
                <h4 className="font-mono text-mono-sm uppercase text-accent">Contact</h4>
                <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant">
                  <li><a href="mailto:connect@adwogi.com" className="hover:text-accent transition-colors">connect@adwogi.com</a></li>
                  <li>Dubai, UAE</li>
                </ul>
              </div>
            </div>
            <div className="pt-gutter-lg border-t border-on-navy/15 flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-mono text-mono-sm text-on-navy-variant">
              <span>© 2026 AdWogi. All rights reserved.</span>
              <nav aria-label="Legal" className="flex items-center gap-gutter-lg">
                <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
              </nav>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
