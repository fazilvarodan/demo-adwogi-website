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

export default function SocialMediaMarketing() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    document.title = "AdWogi — Social Media Marketing | Digital Marketing Agency in Dubai";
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
                      <Link key={title} href={href} onClick={() => setServicesOpen(false)} aria-current={title === "Social Media Marketing" ? "page" : undefined} className={`block px-gutter-md py-gutter-sm rounded text-body-md ${title === "Social Media Marketing" ? "font-semibold text-on-surface bg-surface-container-low" : "text-on-surface hover:bg-surface-container-low"}`}>{title}</Link>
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
                      <Link key={title} onClick={() => { setServicesOpen(false); setMobileOpen(false); }} href={href} className={`pl-gutter-md font-body text-body-md py-gutter-xs ${title === "Social Media Marketing" ? "font-semibold text-on-surface" : "text-on-surface-variant"}`}>{title}</Link>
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
                  <span className="font-mono text-mono-sm uppercase text-on-surface tabular-nums">02 • Service / Social Media Marketing</span>
                </div>
                <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">Social presence that builds authority and demand.</h1>
                <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">Consistent, culturally sharp social storytelling for Dubai &amp; GCC brands. We turn Instagram, LinkedIn, and TikTok into compounding brand equity and inbound enquiry channels.</p>
                <div className="cta-row flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a href="#enquiry" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-state-change">
                    <span>Plan Your Social Calendar</span>
                    <Icon className="text-title-md">arrow_outward</Icon>
                  </a>
                  <a href="#deliverables" className="inline-flex items-center justify-center gap-gutter-lg px-gutter-lg py-gutter-md rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-state-change">Explore Deliverables</a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden">
                  <Image src="https://lh3.googleusercontent.com/aida/ALJJyrDZwDmEYNWokF1DVuqS0WrW4gpWpiKjBPmCqjk2gpnPntYiNMbHK3Ikea5U2x8XVyRrK_U5AtbFshWq3pwfkmvaMaoGhRN5oCQZei40hgT0-Rwa0hciWKc8qcjPvxeSTk-Qb3-MW7qBp-9QcAOoTf8UU6VQ5yIEhzO_6LiBw0Qe6xUQJ87aCLp1jiQ9QljCVrMfy9ovbazY3SYSvimqPSS4OXXj--cLBcoxuHk0yy5rd5l_QVAkyZqhjxbcxyV2" alt="AdWogi social media strategy and content production studio" width={800} height={224} className="w-full h-56 object-cover border-b border-outline-variant" sizes="(max-width: 1024px) 100vw, 42vw" />
                  <div className="p-gutter-lg flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-mono-xs uppercase text-on-surface-variant">Weekly Publishing Cadence</span>
                      <span className="font-mono text-mono-xs px-gutter-sm py-gutter-xs rounded service-badge-social">FULL-SERVICE</span>
                    </div>
                    <div className="grid grid-cols-2 gap-gutter-sm">
                      {[["Instagram", "Reels, Carousels, Stories"], ["LinkedIn", "Founder POV & B2B Proof"], ["TikTok", "Native Hooks & Trends"], ["Community", "DM & Comment Triage"]].map(([title, copy]) => (
                        <div key={title} className="bg-surface-container-low rounded p-gutter-sm flex flex-col gap-gutter-xs"><span className="font-title text-title-md text-on-surface">{title}</span><span className="font-mono text-mono-xs text-on-surface-variant">{copy}</span></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="bg-navy text-on-navy py-section-sm">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
              {[
                ["01 • Organic-to-Paid Flywheel", "Lower Paid CAC", "Top-performing organic posts become your highest-converting paid ad creatives, cutting production waste."],
                ["02 • Brand Recall", "Consistent Visual Voice", "Every grid, caption, and story reflects one cohesive editorial standard—never random template filler."],
                ["03 • Inbound Pipeline", "Built for DMs & Leads", "Content pillars mapped directly to buyer objections so followers convert into consultations and orders."],
              ].map(([label, title, copy]) => (
                <div key={title} className="flex flex-col gap-gutter-sm border-t border-on-navy/20 pt-gutter-md"><span className="font-mono text-mono-sm uppercase text-accent">{label}</span><h2 className="font-title text-title-lg text-on-navy">{title}</h2><p className="font-body text-body-md text-on-navy-variant">{copy}</p></div>
              ))}
            </div>
          </section>

          <section id="deliverables" className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
                <div className="lg:col-span-7 flex flex-col gap-gutter-sm"><span className="font-mono text-mono-sm uppercase text-on-surface-variant">Key Deliverables</span><h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">End-to-end channel management, every month.</h2></div>
                <p className="lg:col-span-5 font-body text-body-md text-on-surface-variant">From strategy and shoot direction to copywriting, scheduling, and monthly performance reviews.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                {[
                  ["01 • STRATEGY", "Content Pillars & Calendar", "Structured monthly programming balancing education, product proof, founder voice, and cultural moments.", ["Channel-by-channel positioning", "Bilingual EN / AR copywriting", "Monthly approval deck"], true],
                  ["02 • PRODUCTION", "Reels, Carousels & Design", "Studio-directed short-form video, editorial carousels, and story sequences built for saves and shares.", ["On-site Dubai shoot days", "Motion-first carousel templates", "Hook & caption scripting"], false],
                  ["03 • GROWTH", "Community & Creator Seeding", "Active engagement, DM lead capture, and vetted UAE creator partnerships that extend organic reach.", ["Daily comment & DM management", "Micro-influencer coordination", "Monthly reach & conversion report"], false],
                ].map(([badge, title, copy, bullets, featured]) => (
                  <article key={String(title)} className={`${featured ? "service-card-social" : "bg-surface-container-low"} border border-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full`}>
                    <div className="flex flex-col gap-gutter-md"><span className={`self-start font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded ${featured ? "service-badge-social" : "bg-navy text-on-navy"} tabular-nums`}>{badge}</span><h3 className="font-headline text-headline-md text-on-surface">{title}</h3><p className="font-body text-body-md text-on-surface-variant">{copy}</p></div>
                    <ul className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-outline-variant font-body text-body-md text-on-surface">{(bullets as readonly string[]).map(bullet => <li key={bullet}>• {bullet}</li>)}</ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-28 bg-navy text-on-navy rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
                <span className="font-mono text-mono-sm uppercase text-accent">Working Process</span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-navy text-balance">Predictable creative output without chasing freelancers.</h2>
                <p className="font-body text-body-md text-on-navy-variant">One monthly sprint keeps your team focused on running the business while we handle ideation, production, and publishing.</p>
                <a href="#enquiry" className="self-start inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-surface-container-lowest transition-colors"><span>Book a Discovery Call</span><Icon className="text-title-md">arrow_outward</Icon></a>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                {[
                  ["01", "Voice & Audience Mapping", "We audit your existing channels, competitors, and customer questions to define 4 clear content pillars."],
                  ["02", "Monthly Content Matrix", "You review a complete 30-day grid of scripts, visual concepts, and publishing dates in one clean approval."],
                  ["03", "Batch Shoot & Design Sprint", "Our team shoots, edits, and designs the full month’s assets in a focused production window."],
                  ["04", "Publish, Engage & Amplify", "We manage daily publishing, community replies, and boost top organic winners into paid campaigns."],
                ].map(([number, title, copy]) => (
                  <div key={number} className="bg-surface-container-lowest border border-outline-variant rounded p-gutter-lg flex gap-gutter-lg items-start"><span className="font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded bg-surface-container-low text-on-surface tabular-nums shrink-0">{number}</span><div className="flex flex-col gap-gutter-xs"><h3 className="font-title text-title-lg text-on-surface">{title}</h3><p className="font-body text-body-md text-on-surface-variant">{copy}</p></div></div>
                ))}
              </div>
            </div>
          </section>

          <section id="enquiry" className="bg-surface py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
              <div className="bg-navy text-on-navy rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs max-w-2xl"><span className="font-mono text-mono-sm uppercase text-accent">Ready for Consistent Momentum?</span><h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-navy text-balance">Let’s turn your social channels into a growth asset.</h2></div>
                <div className="cta-row flex flex-wrap gap-gutter-md"><a href="mailto:connect@adwogi.com?subject=Social%20Media%20Marketing%20Enquiry" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-surface-container-lowest hover:text-on-surface transition-colors duration-state-change"><span>Book a Strategy Call</span><Icon className="text-title-md">arrow_outward</Icon></a><Link href="/our-work" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-on-navy/30 text-on-navy font-label text-label-lg hover:border-accent hover:text-accent transition-colors duration-state-change">See Our Work</Link></div>
              </div>
            </div>
          </section>
        </main>

        <footer className="bg-navy text-on-navy border-t border-navy-container pt-section-sm pb-gutter-xl overflow-hidden">
          <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl">
              <div className="flex flex-col gap-gutter-md"><Link href="/" className="inline-flex items-center shrink-0" aria-label="AdWogi home"><Image src="/images/logo-5.png" alt="AdWogi" width={180} height={56} className="h-7 w-auto brightness-0 invert" /></Link><p className="font-body text-body-md text-on-navy-variant">Digital marketing agency in Dubai, UAE.</p></div>
              <div className="flex flex-col gap-gutter-md"><h4 className="font-mono text-mono-sm uppercase text-accent">Navigate</h4><ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant"><li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li><li><Link href="/about-us" className="hover:text-accent transition-colors">About Us</Link></li><li><Link href="/our-work" className="hover:text-accent transition-colors">Our Work</Link></li><li><Link href="/insights" className="hover:text-accent transition-colors">Insights</Link></li></ul></div>
              <div className="flex flex-col gap-gutter-md"><h4 className="font-mono text-mono-sm uppercase text-accent">Services</h4><ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant">{services.map(([title, href]) => <li key={title}><Link href={href} className={title === "Social Media Marketing" ? "text-on-navy" : "hover:text-accent transition-colors"}>{title}</Link></li>)}</ul></div>
              <div className="flex flex-col gap-gutter-md"><h4 className="font-mono text-mono-sm uppercase text-accent">Contact</h4><ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant"><li><a href="mailto:connect@adwogi.com" className="hover:text-accent transition-colors">connect@adwogi.com</a></li><li>Dubai, UAE</li></ul></div>
            </div>
            <div className="pt-gutter-lg border-t border-on-navy/15 flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-mono text-mono-sm text-on-navy-variant"><span>© 2026 AdWogi. All rights reserved.</span><nav aria-label="Legal" className="flex items-center gap-gutter-lg"><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></nav></div>
          </div>
        </footer>
      </div>
    </>
  );
}
