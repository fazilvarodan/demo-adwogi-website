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

export default function BrandingIdentity() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    document.title = "AdWogi — Branding & Brand Identity | Digital Marketing Agency in Dubai";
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
                      <Link key={title} href={href} onClick={() => setServicesOpen(false)} aria-current={title === "Branding & Brand Identity" ? "page" : undefined} className={`block px-gutter-md py-gutter-sm rounded text-body-md ${title === "Branding & Brand Identity" ? "font-semibold text-on-surface bg-surface-container-low" : "text-on-surface hover:bg-surface-container-low"}`}>{title}</Link>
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
                      <Link key={title} onClick={() => { setServicesOpen(false); setMobileOpen(false); }} href={href} className={`pl-gutter-md font-body text-body-md py-gutter-xs ${title === "Branding & Brand Identity" ? "font-semibold text-on-surface" : "text-on-surface-variant"}`}>{title}</Link>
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
              <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
                <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full border border-outline-variant bg-surface-container-lowest">
                  <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                  <span className="font-mono text-mono-sm uppercase text-on-surface tabular-nums">03 • Service / Branding &amp; Brand Identity</span>
                </div>
                <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">Brand systems built to command higher margins.</h1>
                <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">We craft strategic brand positioning, distinctive visual identities, and scalable design systems for ambitious founders—so customers trust you faster and pay a premium.</p>
                <div className="cta-row flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a href="#enquiry" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-state-change">
                    <span>Start a Brand Project</span>
                    <Icon className="text-title-md">arrow_outward</Icon>
                  </a>
                  <Link href="/our-work" className="inline-flex items-center justify-center gap-gutter-lg px-gutter-lg py-gutter-md rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-state-change">View Identity Work</Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {[
                  ["https://lh3.googleusercontent.com/aida/ALJJyrDyxr4yqBAjpYFz_5vgMDIrB5cqGzRxswcN9M2A-tHuDmNgPI4aws7GBJcM-RBl3pK8az0UQ8sor4iHdsUEMjjPJwQNRRqt8WruRiL0XmTbegvSI9gIhNNvIbVTwRA0JAav2lvwXJB_LiEIGW6RWCQsDq1wJxXM0G6g4mzm8WnxTPo4fukiEL-SvzMnKsZHTmBNoaSDFkBWpgQQghAOxGpq7Uo6G-m_JETET6rFJNKGESsTlcP7NFQzBg", "Al Safwa brand identity and packaging", "Al Safwa", "Identity & Packaging"],
                  ["https://lh3.googleusercontent.com/aida/ALJJyrBiNBOtQXjVw9MS0K7z-dgT81OSVsCsPFT2qRaCNm_dypZuZyOjGvJ1WtmKrth7wgBBVpftlbv1S8A7bDhclGhaWkWHYk9n7FQMBQUQXPD5e7oQ0hzh3xbhWWsqQpXDaxiAtLoe6WuIIt-uyCOpMC8qV5ynlyySx9lzI6Rxm4zJdoiqOoaU5v9i9N41atLwpiUUsJbolFz13IAOVqh8FPkXS9YjczStLZLzHTdbjcZgtHWVfLBw8ro", "Glain luxury brand identity system", "Glain", "Visual System"],
                ].map(([src, alt, title, label]) => (
                  <div key={title} className="bg-surface-container-lowest border border-outline-variant rounded overflow-hidden flex flex-col">
                    <Image src={src} alt={alt} width={800} height={224} className="w-full h-56 object-cover border-b border-outline-variant" sizes="(max-width: 640px) 100vw, 25vw" />
                    <div className="p-gutter-md flex items-center justify-between"><span className="font-title text-title-md text-on-surface">{title}</span><span className="font-mono text-mono-xs uppercase text-on-surface-variant">{label}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <section className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-5 flex flex-col gap-gutter-sm"><span className="font-mono text-mono-sm uppercase text-on-surface-variant">Commercial Value</span><h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">Good branding is a growth multiplier.</h2></div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <div className="service-card-branding border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm"><span className="self-start font-mono text-mono-xs px-gutter-sm py-gutter-xs rounded service-badge-branding">PRICING POWER</span><h3 className="font-title text-title-lg text-on-surface">Escape price wars</h3><p className="font-body text-body-md text-on-surface-variant">Distinctive positioning separates you from lookalike competitors so you win on perceived value, not discounts.</p></div>
                <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm"><span className="self-start font-mono text-mono-xs px-gutter-sm py-gutter-xs rounded bg-navy text-on-navy">SPEED TO MARKET</span><h3 className="font-title text-title-lg text-on-surface">Faster campaign execution</h3><p className="font-body text-body-md text-on-surface-variant">A codified typography, color, and template system lets your team ship ads, decks, and web pages in hours.</p></div>
              </div>
            </div>
          </section>

          <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl"><span className="font-mono text-mono-sm uppercase text-on-surface-variant">Key Deliverables</span><h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">Built to work across every touchpoint.</h2></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                {[
                  ["01", "explore", "Brand Strategy & Positioning", "Audience definition, value proposition, verbal tone of voice, and category differentiation."],
                  ["02", "draw", "Logo & Mark Architecture", "Primary wordmark, responsive monograms, lockups, and clear-space rules across print and digital."],
                  ["03", "palette", "Typography & Color System", "Accessible, contrast-tested color palettes and font pairings engineered for web and packaging."],
                  ["04", "inventory_2", "Packaging & Print Collateral", "Print-ready dielines, stationery, retail signage, and unboxing systems built for tactile impact."],
                  ["05", "devices", "Digital & Social Templates", "Ready-to-use Figma kits for pitch decks, social carousels, and paid ad creative variations."],
                  ["06", "menu_book", "Comprehensive Brand Book", "A practical usage manual so internal teams, printers, and future partners stay 100% on-brand."],
                ].map(([number, icon, title, copy]) => (
                  <article key={number} className="bg-surface-container-lowest border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md h-full"><div className="flex items-center justify-between"><span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{number}</span><Icon className="text-on-surface">{icon}</Icon></div><h3 className="font-title text-title-lg text-on-surface">{title}</h3><p className="font-body text-body-md text-on-surface-variant">{copy}</p></article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-navy text-on-navy py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl"><span className="font-mono text-mono-sm uppercase text-accent">Studio Process</span><h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-navy text-balance">Four deliberate stages from brief to brand book.</h2></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
                {[
                  ["01 • DISCOVERY", "Audit & Workshop", "Founder interviews, category mapping, and competitive whitespace analysis."],
                  ["02 • DIRECTION", "Creative Territories", "Two distinct visual and strategic territories presented with real-world mockups."],
                  ["03 • CRAFT", "Identity System", "Refining the chosen direction across logos, type, color, packaging, and digital UI."],
                  ["04 • HANDOVER", "Rollout & Guidelines", "Complete vector/source asset library and brand guidelines ready for launch."],
                ].map(([stage, title, copy]) => (
                  <div key={stage} className="bg-navy-container rounded p-gutter-lg flex flex-col gap-gutter-sm border border-on-navy/10"><span className="font-mono text-mono-sm text-accent tabular-nums">{stage}</span><h3 className="font-title text-title-lg text-on-navy">{title}</h3><p className="font-body text-body-md text-on-navy-variant">{copy}</p></div>
                ))}
              </div>
            </div>
          </section>

          <section id="enquiry" className="bg-surface py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs max-w-2xl"><span className="font-mono text-mono-sm uppercase text-on-surface-variant">Launch or Rebrand</span><h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">Ready to build an identity your market remembers?</h2></div>
                <div className="cta-row flex flex-wrap gap-gutter-md"><a href="mailto:connect@adwogi.com?subject=Branding%20%26%20Identity%20Enquiry" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-state-change"><span>Book a Brand Consultation</span><Icon className="text-title-md">arrow_outward</Icon></a><Link href="/our-work" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-outline-variant bg-surface-container-low text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-state-change">Explore Case Studies</Link></div>
              </div>
            </div>
          </section>
        </main>

        <footer className="bg-navy text-on-navy border-t border-navy-container pt-section-sm pb-gutter-xl overflow-hidden">
          <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl">
              <div className="flex flex-col gap-gutter-md"><Link href="/" className="inline-flex items-center shrink-0" aria-label="AdWogi home"><Image src="/images/logo-5.png" alt="AdWogi" width={180} height={56} className="h-7 w-auto brightness-0 invert" /></Link><p className="font-body text-body-md text-on-navy-variant">Digital marketing agency in Dubai, UAE.</p></div>
              <div className="flex flex-col gap-gutter-md"><h4 className="font-mono text-mono-sm uppercase text-accent">Navigate</h4><ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant"><li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li><li><Link href="/about-us" className="hover:text-accent transition-colors">About Us</Link></li><li><Link href="/our-work" className="hover:text-accent transition-colors">Our Work</Link></li><li><Link href="/insights" className="hover:text-accent transition-colors">Insights</Link></li></ul></div>
              <div className="flex flex-col gap-gutter-md"><h4 className="font-mono text-mono-sm uppercase text-accent">Services</h4><ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant">{services.map(([title, href]) => <li key={title}><Link href={href} className={title === "Branding & Brand Identity" ? "text-on-navy" : "hover:text-accent transition-colors"}>{title}</Link></li>)}</ul></div>
              <div className="flex flex-col gap-gutter-md"><h4 className="font-mono text-mono-sm uppercase text-accent">Contact</h4><ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant"><li><a href="mailto:connect@adwogi.com" className="hover:text-accent transition-colors">connect@adwogi.com</a></li><li>Dubai, UAE</li></ul></div>
            </div>
            <div className="pt-gutter-lg border-t border-on-navy/15 flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-mono text-mono-sm text-on-navy-variant"><span>© 2026 AdWogi. All rights reserved.</span><nav aria-label="Legal" className="flex items-center gap-gutter-lg"><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></nav></div>
          </div>
        </footer>
      </div>
    </>
  );
}
