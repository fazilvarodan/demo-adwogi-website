"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const Icon = ({ children, className = "" }: { children: string; className?: string }) => (
  <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{children}</span>
);

const services = [
  ["Performance Marketing", "/services/performance-marketing"],
  ["Social Media Marketing", "/services/social-media-marketing"],
  ["Branding & Brand Identity", "/services/branding-identity"],
  ["Video & Motion Graphics", "/services/video-motion-graphics"],
] as const;

export default function PerformanceMarketing() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    document.title = "AdWogi — Performance Marketing | Digital Marketing Agency in Dubai";
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMobileOpen(false); setServicesOpen(false); }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", closeOnEscape); };
  }, [mobileOpen]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-gutter-md focus:py-gutter-sm focus:rounded-full focus:bg-accent focus:text-on-accent font-label text-label-lg">Skip to content</a>
      <div className="internal-page min-h-[1024px] flex flex-col">
        <header className="sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl h-20 flex items-center justify-between gap-gutter-lg">
            <Link href="/" className="inline-flex items-center shrink-0" aria-label="AdWogi home">
              <Image src="/images/logo-1.png" alt="AdWogi" width={180} height={56} className="h-7 w-auto" />
            </Link>
            <button type="button" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen} aria-controls="mobile-nav" onClick={() => setMobileOpen(v => !v)} className="hamburger-button lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant text-on-surface hover:border-primary">
              <span className="hamburger-icon" aria-hidden="true" />
            </button>
            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-gutter-xl flex-1 justify-end">
              <Link href="/" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">Home</Link>
              <Link href="/about-us" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">About Us</Link>
              <div className="relative">
                <button type="button" aria-expanded={servicesOpen} aria-haspopup="true" aria-controls="services-dropdown-menu" onClick={() => setServicesOpen(v => !v)} className="inline-flex items-center gap-1 font-label text-label-lg text-on-surface border-b-2 border-accent pb-1 transition-colors duration-state-change">
                  <span>Services</span>
                  <Icon className="text-body-md">expand_more</Icon>
                </button>
                {servicesOpen && (
                  <div id="services-dropdown-menu" className="absolute left-0 top-full mt-gutter-sm w-64 bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-sm z-50">
                    {services.map(([title, href]) => (
                      <Link key={title} href={href} onClick={() => setServicesOpen(false)} aria-current={title === "Performance Marketing" ? "page" : undefined} className={`block px-gutter-md py-gutter-sm rounded text-body-md ${title === "Performance Marketing" ? "font-semibold text-on-surface bg-surface-container-low" : "text-on-surface hover:bg-surface-container-low"}`}>{title}</Link>
                    ))}
                  </div>
                )}
              </div>
              <Link href="/our-work" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">Our Work</Link>
              <Link href="/insights" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">Insights</Link>
              <Link href="/#contact" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">Contact</Link>
              <a href="#enquiry" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-state-change whitespace-nowrap">
                <span>Book a Strategy Call</span>
                <Icon className="text-title-md">arrow_outward</Icon>
              </a>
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
                    {services.map(([title, href]) => (
                      <Link key={title} onClick={() => { setServicesOpen(false); setMobileOpen(false); }} href={href} className={`pl-gutter-md font-body text-body-md py-gutter-xs ${title === "Performance Marketing" ? "font-semibold text-on-surface" : "text-on-surface-variant"}`}>{title}</Link>
                    ))}
                  </div>}
                </div>
                <Link onClick={() => setMobileOpen(false)} href="/our-work" className="font-label text-label-lg text-on-surface-variant py-gutter-xs border-b border-outline-variant">Our Work</Link>
                <Link onClick={() => setMobileOpen(false)} href="/insights" className="font-label text-label-lg text-on-surface-variant py-gutter-xs border-b border-outline-variant">Insights</Link>
                <a onClick={() => setMobileOpen(false)} href="#enquiry" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg mt-gutter-sm">
                  <span>Book a Strategy Call</span>
                  <Icon className="text-title-md">arrow_outward</Icon>
                </a>
              </div>
            </div>
          )}
        </header>

        <main id="main" className="flex-1">
          <section className="bg-surface hero-dot-grid border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
                <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full border border-outline-variant bg-surface-container-lowest">
                  <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                  <span className="font-mono text-mono-sm uppercase text-on-surface tabular-nums">01 • Service / Performance Marketing</span>
                </div>
                <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">Paid acquisition engineered for measurable ROI.</h1>
                <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">We build full-funnel Google, Meta, TikTok, and LinkedIn acquisition systems in Dubai—pairing unit-economics discipline with rapid creative testing so every dirham compounds into qualified pipeline and revenue.</p>
                <div className="cta-row flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a href="#enquiry" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-state-change">
                    <span>Request a Media Audit</span>
                    <Icon className="text-title-md">arrow_outward</Icon>
                  </a>
                  <Link href="/our-work" className="inline-flex items-center justify-center gap-gutter-lg px-gutter-lg py-gutter-md rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-state-change">
                    View Campaign Proof
                  </Link>
                </div>
              </div>

              <aside className="lg:col-span-5 bg-navy text-on-navy rounded-md border border-navy-container p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
                <header className="flex items-center justify-between gap-gutter-sm border-b border-on-navy/15 pb-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-mono-xs uppercase text-accent">Channel Telemetry</span>
                    <h2 className="font-title text-title-lg text-on-navy">Blended Growth Benchmark</h2>
                  </div>
                  <span className="font-mono text-mono-xs px-gutter-sm py-gutter-xs rounded service-badge-performance tabular-nums">UAE 2026</span>
                </header>
                <div className="grid grid-cols-2 gap-gutter-md">
                  <div className="bg-navy-container rounded p-gutter-md flex flex-col gap-gutter-xs"><span className="font-mono text-mono-xs uppercase text-on-navy-variant">Blended ROAS</span><span className="font-headline text-headline-lg-mobile md:text-headline-lg text-accent tabular-nums">4.2x</span></div>
                  <div className="bg-navy-container rounded p-gutter-md flex flex-col gap-gutter-xs"><span className="font-mono text-mono-xs uppercase text-on-navy-variant">CAC Reduction</span><span className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-navy tabular-nums">-34%</span></div>
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-mono text-mono-xs uppercase text-on-navy-variant">Managed Platforms</span>
                  <div className="grid grid-cols-2 gap-gutter-sm">
                    {[["search", "Google Search"], ["ads_click", "Meta Ads"], ["play_circle", "TikTok Ads"], ["business_center", "LinkedIn B2B"]].map(([icon, label]) => (
                      <div key={label} className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded border border-on-navy/15"><Icon className="text-accent text-title-md">{icon}</Icon><span className="font-body text-body-md text-on-navy">{label}</span></div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </section>
              <section className="bg-navy text-on-navy py-gutter-xl">
                <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-xs"><span className="font-display text-display-lg-mobile md:text-display-lg text-accent tabular-nums">+247%</span><span className="font-mono text-mono-sm uppercase text-on-navy-variant">Avg. Qualified Pipeline</span></div>
                  <div className="flex flex-col gap-gutter-xs"><span className="font-display text-display-lg-mobile md:text-display-lg text-on-navy tabular-nums">14d</span><span className="font-mono text-mono-sm uppercase text-on-navy-variant">Creative Testing Sprints</span></div>
                  <div className="flex flex-col gap-gutter-xs"><span className="font-display text-display-lg-mobile md:text-display-lg text-accent tabular-nums">98%</span><span className="font-mono text-mono-sm uppercase text-on-navy-variant">Conversion Tracking Accuracy</span></div>
                  <div className="flex flex-col gap-gutter-xs"><span className="font-display text-display-lg-mobile md:text-display-lg text-on-navy tabular-nums">Weekly</span><span className="font-mono text-mono-sm uppercase text-on-navy-variant">Founder P&amp;L Reporting</span></div>
                </div>
              </section>

              <section className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
                <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                  <div className="lg:col-span-5 flex flex-col gap-gutter-sm"><span className="font-mono text-mono-sm uppercase text-on-surface-variant">Why AdWogi Media</span><h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">Vanity impressions don’t pay the bills.</h2></div>
                  <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
                    <p className="font-body text-body-lg text-on-surface-variant text-pretty">Most ad accounts bleed budget on broad targeting, stale creative, and broken attribution. We treat paid media as a capital allocation problem—aligning bids, landing pages, and offer positioning around your real contribution margin.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-gutter-sm">
                      <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs"><Icon className="text-on-surface text-headline-md">monitoring</Icon><h3 className="font-title text-title-lg text-on-surface">Margin-First Bidding</h3><p className="font-body text-body-md text-on-surface-variant">Campaigns structured around target CAC, payback windows, and qualified lead quality—not cheap clicks.</p></div>
                      <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs"><Icon className="text-on-surface text-headline-md">bolt</Icon><h3 className="font-title text-title-lg text-on-surface">Creative-Led Targeting</h3><p className="font-body text-body-md text-on-surface-variant">Fresh static and video hooks shipped every two weeks to beat ad fatigue across UAE and GCC auctions.</p></div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
                <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-sm max-w-2xl"><span className="font-mono text-mono-sm uppercase text-on-surface-variant">Key Deliverables</span><h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">Everything required to scale acquisition.</h2></div>
                    <p className="font-body text-body-md text-on-surface-variant max-w-md">Structured under one senior growth desk—no handoffs between media buyers, designers, and tracking specialists.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
                    {[
                      ["01 • SEARCH & INTENT", "travel_explore", "Google Search, PMax & Shopping", "Capture high-intent buyers actively searching for your category across Dubai, Abu Dhabi, and international markets.", ["High-intent keyword & negative match architecture", "Merchant Center feed & Shopping optimization", "Competitor conquesting & brand defense"], true],
                      ["02 • PAID SOCIAL", "campaign", "Meta, TikTok & LinkedIn Demand", "Generate net-new demand with structured prospecting, retargeting, and bi-weekly ad creative testing.", ["Advantage+ & broad-prospecting test matrices", "B2B decision-maker ABM on LinkedIn", "Dynamic catalog & retargeting sequences"], false],
                      ["03 • CONVERSION", "web", "Landing Pages & Funnel CRO", "Turn paid clicks into booked calls and checkouts with dedicated, fast-loading conversion pages.", ["Campaign-matched landing page wireframes", "Lead form & WhatsApp routing optimization", "A/B offer, headline, and social proof testing"], false],
                      ["04 • ATTRIBUTION", "analytics", "Server-Side Tracking & CRM Sync", "Clean signal fed back to ad algorithms so platforms optimize for closed revenue, not raw form fills.", ["GA4, Meta CAPI & Google Enhanced Conversions", "Offline CRM conversion feedback loops", "Live executive Looker Studio dashboard"], false],
                    ].map(([badge, icon, title, copy, bullets, featured]) => (
                      <article key={String(title)} className={`${featured ? "service-card-performance" : "bg-surface-container-lowest"} border border-outline-variant rounded p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full`}>
                        <div className="flex flex-col gap-gutter-md"><div className="flex items-center justify-between"><span className={`font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded ${featured ? "service-badge-performance" : "bg-navy text-on-navy"} tabular-nums`}>{badge}</span><Icon className="text-on-surface">{String(icon)}</Icon></div><h3 className="font-headline text-headline-md text-on-surface">{title}</h3><p className="font-body text-body-md text-on-surface-variant">{copy}</p></div>
                        <ul className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-outline-variant font-body text-body-md text-on-surface">{(bullets as readonly string[]).map(bullet => <li key={bullet} className="flex items-center gap-gutter-sm"><Icon className="text-title-md">check</Icon>{bullet}</li>)}</ul>
                      </article>
                    ))}
                  </div>
                </div>
              </section>

              <section className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
                <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
                  <div className="flex flex-col gap-gutter-sm max-w-2xl"><span className="font-mono text-mono-sm uppercase text-on-surface-variant">How We Work</span><h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">From audit to profitable scale in four sprints.</h2></div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
                    {[
                      ["Week 01", "Audit & Unit Economics", "We dissect historical ad spend, margins, LTV, and competitor positioning to set clear CAC targets.", false],
                      ["Week 02", "Tracking & Funnel Build", "Server-side events, UTM governance, landing pages, and launch-ready ad sets go live with zero blind spots.", false],
                      ["Weeks 03–04", "Creative & Bid Testing", "Structured hypothesis testing across hooks, offers, and audiences—cutting losers fast and isolating winners.", false],
                      ["Ongoing", "Scale & Governance", "Incremental budget scaling on winning campaigns paired with weekly founder briefings and next-sprint plans.", true],
                    ].map(([week, title, copy, dark]) => (
                      <div key={String(title)} className={`${dark ? "bg-navy text-on-navy border-navy" : "bg-surface-container-low border-outline-variant"} border rounded p-gutter-lg flex flex-col gap-gutter-md h-full`}>
                        <span className={`font-mono text-mono-sm uppercase ${dark ? "text-accent" : "text-on-surface-variant"} tabular-nums`}>{week}</span><h3 className={`font-title text-title-lg ${dark ? "text-on-navy" : "text-on-surface"}`}>{title}</h3><p className={`font-body text-body-md ${dark ? "text-on-navy-variant" : "text-on-surface-variant"}`}>{copy}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
                <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-sm"><span className="font-mono text-mono-sm uppercase text-on-surface-variant">Selected Proof</span><h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Performance campaigns in market</h2></div>
                    <Link href="/our-work" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface hover:text-on-surface-variant transition-colors"><span>Explore all work</span><Icon className="text-title-md">arrow_forward</Icon></Link>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                    {[
                      ["/images/campaign-3.jpg", "Armaz • GCC Launch", "3.8x ROAS", "Full-funnel paid social & search launch", "Scaled regional customer acquisition across Meta and Google Shopping with localized creative sprints."],
                      ["/images/campaign-5.jpg", "Tahwiya • UAE B2B", "-41% CPL", "High-intent Search & LinkedIn pipeline", "Rebuilt search intent clusters and dedicated landing pages to qualify commercial inquiries at lower cost."],
                    ].map(([image, label, metric, title, copy]) => (
                      <article key={String(title)} className="bg-surface-container-lowest border border-outline-variant rounded overflow-hidden flex flex-col">
                        <Image src={String(image)} alt={String(title)} width={800} height={256} className="w-full h-64 object-cover border-b border-outline-variant" />
                        <div className="p-gutter-lg flex flex-col gap-gutter-sm"><div className="flex items-center justify-between"><span className="font-mono text-mono-xs uppercase text-on-surface-variant">{label}</span><span className="font-mono text-mono-xs px-gutter-sm py-gutter-xs rounded service-badge-performance tabular-nums">{metric}</span></div><h3 className="font-title text-title-lg text-on-surface">{title}</h3><p className="font-body text-body-md text-on-surface-variant">{copy}</p></div>
                      </article>
                    ))}
                  </div>
                </div>
              </section>

              <section id="enquiry" className="bg-surface py-section-sm lg:py-section-lg">
                <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
                  <div className="bg-navy text-on-navy rounded-lg p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
                    <div className="lg:col-span-7 flex flex-col gap-gutter-md"><span className="font-mono text-mono-sm uppercase text-accent">Start With Clarity</span><h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-navy text-balance">Want to know where your ad spend is leaking?</h2><p className="font-body text-body-lg text-on-navy-variant max-w-prose">Book a 30-minute strategy call. We’ll review your current ad accounts, funnel conversion rate, and share a concrete 90-day acquisition plan.</p></div>
                    <div className="cta-row lg:col-span-5 flex flex-wrap lg:justify-end gap-gutter-md"><a href="mailto:connect@adwogi.com?subject=Performance%20Marketing%20Audit%20Enquiry" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-surface-container-lowest hover:text-on-surface transition-colors duration-state-change"><span>Book a Strategy Call</span><Icon className="text-title-md">arrow_outward</Icon></a><Link href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-on-navy/30 text-on-navy font-label text-label-lg hover:border-accent hover:text-accent transition-colors duration-state-change">Send Project Brief</Link></div>
                  </div>
                </div>
              </section>
        </main>

        <footer className="bg-navy text-on-navy border-t border-navy-container pt-section-sm pb-gutter-xl overflow-hidden">
              <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl">
                  <div className="flex flex-col gap-gutter-md"><Link href="/" className="inline-flex items-center shrink-0" aria-label="AdWogi home"><Image src="/images/logo-5.png" alt="AdWogi" width={180} height={56} className="h-7 w-auto brightness-0 invert" /></Link><p className="font-body text-body-md text-on-navy-variant">Digital marketing agency in Dubai, UAE.</p></div>
                  <div className="flex flex-col gap-gutter-md"><h4 className="font-mono text-mono-sm uppercase text-accent">Navigate</h4><ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant"><li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li><li><Link href="/about-us" className="hover:text-accent transition-colors">About Us</Link></li><li><Link href="/our-work" className="hover:text-accent transition-colors">Our Work</Link></li><li><Link href="/insights" className="hover:text-accent transition-colors">Insights</Link></li></ul></div>
                  <div className="flex flex-col gap-gutter-md"><h4 className="font-mono text-mono-sm uppercase text-accent">Services</h4><ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant">{services.map(([title, href]) => <li key={title}><Link href={href} className={title === "Performance Marketing" ? "text-on-navy" : "hover:text-accent transition-colors"}>{title}</Link></li>)}</ul></div>
                  <div className="flex flex-col gap-gutter-md"><h4 className="font-mono text-mono-sm uppercase text-accent">Contact</h4><ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant"><li><a href="mailto:connect@adwogi.com" className="hover:text-accent transition-colors">connect@adwogi.com</a></li><li>Dubai, UAE</li></ul></div>
                </div>
                <div className="pt-gutter-lg border-t border-on-navy/15 flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-mono text-mono-sm text-on-navy-variant"><span>© 2026 AdWogi. All rights reserved.</span><nav aria-label="Legal" className="flex items-center gap-gutter-lg"><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></nav></div>
              </div>
        </footer>
      </div>
    </>
  );
}
