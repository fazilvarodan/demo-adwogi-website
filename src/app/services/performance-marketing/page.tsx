"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AdwogiIcon from "../../components/AdwogiIcon";

const Icon = AdwogiIcon;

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
    document.title = "adwogi — Performance Marketing | Digital Marketing Agency in Dubai";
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
            <Link href="/" className="inline-flex items-center shrink-0" aria-label="adwogi home">
              <Image src="/images/logo-1.png" alt="adwogi" width={180} height={56} className="h-7 w-auto" />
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
              <Link href="/#contact" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">Contact</Link>
              <a href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-state-change whitespace-nowrap">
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
                    <span>Services</span>
                  </button>
                  {servicesOpen && <div id="mobile-services" className="flex flex-col gap-gutter-xs pb-gutter-sm">
                    {services.map(([title, href]) => (
                      <Link key={title} onClick={() => { setServicesOpen(false); setMobileOpen(false); }} href={href} className={`pl-gutter-md font-body text-body-md py-gutter-xs ${title === "Performance Marketing" ? "font-semibold text-on-surface" : "text-on-surface-variant"}`}>{title}</Link>
                    ))}
                  </div>}
                </div>
                <Link onClick={() => setMobileOpen(false)} href="/our-work" className="font-label text-label-lg text-on-surface-variant py-gutter-xs border-b border-outline-variant">Our Work</Link>
                <a onClick={() => setMobileOpen(false)} href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg mt-gutter-sm">
                  <span>Book a Strategy Call</span>
                  <Icon className="text-title-md">arrow_outward</Icon>
                </a>
              </div>
            </div>
          )}
        </header>

        <main id="main" className="flex-1">
          <section className="bg-surface hero-dot-grid border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex justify-center">
              <div className="w-full max-w-4xl flex flex-col items-start gap-gutter-lg">
                <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full border border-outline-variant bg-surface-container-lowest">
                  <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                  <span className="type-eyebrow uppercase text-on-surface tabular-nums">01 • Service / Performance Marketing</span>
                </div>
                <h1 className="text-on-surface type-display-xl text-balance">Performance Marketing That Turns Ad Spend Into Business Growth.</h1>
                <p className="type-body-lg text-on-surface-variant max-w-prose text-pretty">Reach qualified customers and generate leads through data-driven Google and Meta campaigns, combining strategic planning, creative testing and optimisation to improve customer acquisition across the UAE and GCC.</p>
                <div className="cta-row flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent type-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-state-change">
                    <span>Request a Media Audit</span>
                    <Icon className="text-title-md">arrow_outward</Icon>
                  </a>
                  <Link href="/our-work" className="inline-flex items-center justify-center gap-gutter-lg px-gutter-lg py-gutter-md rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface type-label-lg hover:border-primary transition-colors duration-state-change">
                    View Campaign Proof
                  </Link>
                </div>
              </div>

            </div>
          </section>
              <section className="bg-navy text-on-navy py-gutter-xl">
                <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-xs"><span className="text-accent type-display-lg tabular-nums">+247%</span><span className="type-eyebrow uppercase text-on-navy-variant">Avg. Qualified Pipeline</span></div>
                  <div className="flex flex-col gap-gutter-xs"><span className="text-on-navy type-display-lg tabular-nums">14d</span><span className="type-eyebrow uppercase text-on-navy-variant">Creative Testing Sprints</span></div>
                  <div className="flex flex-col gap-gutter-xs"><span className="text-accent type-display-lg tabular-nums">98%</span><span className="type-eyebrow uppercase text-on-navy-variant">Conversion Tracking Accuracy</span></div>
                  <div className="flex flex-col gap-gutter-xs"><span className="text-on-navy type-display-lg tabular-nums">Weekly</span><span className="type-eyebrow uppercase text-on-navy-variant">Founder P&amp;L Reporting</span></div>
                </div>
              </section>

              <section className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
                <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                  <div className="lg:col-span-5 flex flex-col gap-gutter-sm"><span className="type-eyebrow uppercase text-on-surface-variant">Why adwogi Media</span><h2 className="text-on-surface type-display-lg text-balance">Clicks Don't Build Businesses. Profitable Conversions Do.</h2></div>
                  <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
                    <p className="type-body-lg text-on-surface-variant text-pretty">Many campaigns chase clicks and impressions without delivering business value. At adwogi, we prioritise qualified leads, customer acquisition costs and conversions, aligning every advertising decision with your business growth objectives.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-gutter-sm">
                      <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs"><Icon className="text-on-surface text-headline-md">monitoring</Icon><h3 className="type-title-lg text-on-surface">Performance-Led Strategy</h3><p className="type-body-md text-on-surface-variant">Every campaign starts with clear objectives, audience research and a defined acquisition strategy. We align targeting, messaging and budget with the customers your business wants to reach.</p></div>
                      <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs"><Icon className="text-on-surface text-headline-md">bolt</Icon><h3 className="type-title-lg text-on-surface">Continuous Testing & Optimisation</h3><p className="type-body-md text-on-surface-variant">We test creatives, audiences, landing pages and campaign strategies to identify what works. Performance insights guide ongoing improvements to reduce wasted spend and strengthen results.</p></div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
                <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-sm max-w-2xl"><span className="type-eyebrow uppercase text-on-surface-variant">Key Deliverables</span><h2 className="text-on-surface type-display-lg text-balance">Everything You Need to Drive Better Campaign Performance.</h2></div>
                    <p className="type-body-md text-on-surface-variant max-w-md">From campaign strategy to conversion tracking, we manage the essential parts of paid acquisition to help your business attract the right audience, generate qualified leads and improve marketing performance.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
                    {[
                      ["01 • SEARCH & INTENT", "travel_explore", "Google Search, PMax & Shopping", "Capture high-intent buyers actively searching for your category across Dubai, Abu Dhabi, and international markets.", ["High-intent keyword & negative match architecture", "Merchant Center feed & Shopping optimization", "Competitor conquesting & brand defense"], true],
                      ["02 • PAID SOCIAL", "campaign", "Meta & Social Media Advertising", "Reach potential customers across social platforms with targeted campaigns, compelling creatives and continuous audience optimisation.", ["Facebook & Instagram Ads", "Audience targeting and retargeting", "Lead generation campaigns"], false],
                      ["03 • CONVERSION", "web", "Landing Pages & Conversion Optimisation", "Turn advertising traffic into meaningful enquiries and conversions through user-focused landing pages and continuous testing.", ["Landing page strategy", "Conversion-focused page structure", "A/B testing and improvements"], false],
                      ["04 • ATTRIBUTION", "analytics", "Conversion Tracking & Analytics", "Understand what happens after every click with accurate tracking, meaningful reporting and insights that support better decisions.", ["Google Analytics 4 setup", "Google Tag Manager implementation", "Meta Pixel and Conversion API"], false],
                    ].map(([badge, icon, title, copy, bullets, featured]) => (
                      <article key={String(title)} className={`${featured ? "service-card-performance" : "bg-surface-container-lowest"} border border-outline-variant rounded p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full`}>
                        <div className="flex flex-col gap-gutter-md"><div className="flex items-center justify-between"><span className={`type-mono-sm px-gutter-sm py-gutter-xs rounded ${featured ? "service-badge-performance" : "bg-navy text-on-navy"} tabular-nums`}>{badge}</span><Icon className="text-on-surface">{String(icon)}</Icon></div><h3 className="type-headline-md text-on-surface">{title}</h3><p className="type-body-md text-on-surface-variant">{copy}</p></div>
                        <ul className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-outline-variant type-body-md text-on-surface">{(bullets as readonly string[]).map(bullet => <li key={bullet} className="flex items-center gap-gutter-sm"><Icon className="text-title-md">check</Icon>{bullet}</li>)}</ul>
                      </article>
                    ))}
                  </div>
                </div>
              </section>

              <section className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
                <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
                  <div className="flex flex-col gap-gutter-sm max-w-2xl"><span className="type-eyebrow uppercase text-on-surface-variant">How We Work</span><h2 className="text-on-surface type-display-lg text-balance">From audit to profitable scale in four sprints.</h2></div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
                    {[
                      ["Week 01", "Audit & Discover", "We analyse your existing campaigns, target audience, competitors and business goals to identify opportunities and areas for improvement.", false],
                      ["Week 02", "Strategy & Planning", "We develop a performance marketing strategy covering platforms, audience targeting, budget allocation, messaging and campaign objectives.", false],
                      ["Weeks 03–04", "Launch & Execute", "We build and launch campaigns with relevant creatives, carefully structured targeting and conversion tracking to measure performance", false],
                      ["Ongoing", "Optimise & Scale", "We continuously analyse campaign data, test different approaches and optimise budgets to improve results and identify opportunities to scale.", true],
                    ].map(([week, title, copy, dark]) => (
                      <div key={String(title)} className={`${dark ? "bg-navy text-on-navy border-navy" : "bg-surface-container-low border-outline-variant"} border rounded p-gutter-lg flex flex-col gap-gutter-md h-full`}>
                        <span className={`type-eyebrow uppercase ${dark ? "text-accent" : "text-on-surface-variant"} tabular-nums`}>{week}</span><h3 className={`type-title-lg ${dark ? "text-on-navy" : "text-on-surface"}`}>{title}</h3><p className={`type-body-md ${dark ? "text-on-navy-variant" : "text-on-surface-variant"}`}>{copy}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="enquiry" className="bg-surface py-section-sm lg:py-section-lg">
                <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
                  <div className="bg-navy text-on-navy rounded-lg p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
                    <div className="lg:col-span-7 flex flex-col gap-gutter-md"><span className="type-eyebrow uppercase text-accent">READY TO IMPROVE YOUR AD PERFORMANCE?</span><h2 className="type-headline-lg text-on-navy text-balance">Stop Guessing. Start Growing with a Smarter Ad Strategy.</h2><p className="type-body-lg text-on-navy-variant max-w-prose">Whether you're looking to generate more qualified leads, improve campaign performance or make better use of your advertising budget, let's identify the right opportunities for your business.</p></div>
                    <div className="cta-row lg:col-span-5 flex flex-wrap lg:justify-end gap-gutter-md"><Link href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-on-navy/30 text-on-navy type-label-lg hover:border-accent hover:text-accent transition-colors duration-state-change">Send Project Brief</Link></div>
                  </div>
                </div>
              </section>
        </main>

      </div>
    </>
  );
}
