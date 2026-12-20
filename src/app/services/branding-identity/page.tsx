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

export default function BrandingIdentity() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    document.title = "adwogi — Branding & Brand Identity | Digital Marketing Agency in Dubai";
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
                      <Link key={title} href={href} onClick={() => setServicesOpen(false)} aria-current={title === "Branding & Brand Identity" ? "page" : undefined} className={`block px-gutter-md py-gutter-sm rounded text-body-md ${title === "Branding & Brand Identity" ? "font-semibold text-on-surface bg-surface-container-low" : "text-on-surface hover:bg-surface-container-low"}`}>{title}</Link>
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
                      <Link key={title} onClick={() => { setServicesOpen(false); setMobileOpen(false); }} href={href} className={`pl-gutter-md font-body text-body-md py-gutter-xs ${title === "Branding & Brand Identity" ? "font-semibold text-on-surface" : "text-on-surface-variant"}`}>{title}</Link>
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
                  <span className="type-eyebrow uppercase text-on-surface tabular-nums">03 • Service / Branding &amp; Brand Identity</span>
                </div>
                <h1 className="text-on-surface type-display-xl text-balance">Build a Distinctive Brand That Stands Out and Stays Memorable.</h1>
                <p className="type-body-lg text-on-surface-variant max-w-prose text-pretty">We create strategic brand identities that communicate your business value, connect with your target audience and build lasting recognition. From brand positioning and visual identity to complete brand guidelines, we help businesses across the GCC create distinctive, consistent and recognisable brands.</p>
                <div className="cta-row flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent type-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-state-change">
                    <span>Start a Brand Project</span>
                    <Icon className="text-title-md">arrow_outward</Icon>
                  </a>
                  <Link href="/our-work" className="inline-flex items-center justify-center gap-gutter-lg px-gutter-lg py-gutter-md rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface type-label-lg hover:border-primary transition-colors duration-state-change">View Identity Work</Link>
                </div>
              </div>

            </div>
          </section>
          <section className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-5 flex flex-col gap-gutter-sm"><span className="type-eyebrow uppercase text-on-surface-variant">Commercial Value</span><h2 className="text-on-surface type-display-lg text-balance">Good branding is a growth multiplier.</h2></div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <div className="service-card-branding border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm"><span className="self-start type-mono-xs px-gutter-sm py-gutter-xs rounded service-badge-branding">PERCEIVED VALUE</span><h3 className="type-title-lg text-on-surface">Stand Out Beyond Price</h3><p className="type-body-md text-on-surface-variant">Distinctive positioning separates you from lookalike competitors so you win on perceived value, not discounts.</p></div>
                <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm"><span className="self-start type-mono-xs px-gutter-sm py-gutter-xs rounded bg-navy text-on-navy">BRAND CONSISTENCY</span><h3 className="type-title-lg text-on-surface">Create a Consistent Brand Experience</h3><p className="type-body-md text-on-surface-variant">Brand guidelines ensure a consistent visual identity across digital platforms, marketing materials and every customer touchpoint.</p></div>
              </div>
            </div>
          </section>

          <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl"><span className="type-eyebrow uppercase text-on-surface-variant">Key Deliverables</span><h2 className="text-on-surface type-display-lg text-balance">Everything Your Brand Needs to Stand Out Consistently.</h2></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                {[
                  ["01", "explore", "Brand Strategy & Positioning", "Define your brand’s purpose, audience and market position through research, strategy and clear messaging."],
                  ["02", "draw", "Logo & Brand Identity", "Create memorable brand identities with distinctive logos, cohesive colours, typography and consistent visual elements."],
                  ["03", "palette", "Typography & Color System", "Build brand consistency through typography, cohesive colour systems and clear visual identity guidelines."],
                  ["04", "inventory_2", "Packaging & Print Collateral", "Print-ready dielines, stationery, retail signage, and unboxing systems built for tactile impact."],
                  ["05", "devices", "Digital & Social Templates", "Create branded social templates, marketing creatives and presentation designs for consistent digital brand communication."],
                  ["06", "menu_book", "Comprehensive Brand Guidelines", "Ensure brand consistency through clear guidelines for logo usage, colours, typography and applications."],
                ].map(([number, icon, title, copy]) => (
                  <article key={number} className="bg-surface-container-lowest border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md h-full"><div className="flex items-center justify-between"><span className="type-mono-sm text-on-surface-variant tabular-nums">{number}</span><Icon className="text-on-surface">{icon}</Icon></div><h3 className="type-title-lg text-on-surface">{title}</h3><p className="type-body-md text-on-surface-variant">{copy}</p></article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-navy text-on-navy py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl"><span className="type-eyebrow uppercase text-accent">OUR BRANDING PROCESS</span><h2 className="text-on-navy type-display-lg text-balance">A Clear Process. From Brand Discovery to Complete Identity.</h2></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
                {[
                  ["01 • DISCOVERY", "Discovery & Research", "Understand your business, audience, competitors and brand objectives."],
                  ["02 • DIRECTION", "Brand Strategy & Direction", "Define brand positioning, personality, messaging and creative direction."],
                  ["03 • CRAFT", " Identity Design & Development", "Transform strategy into distinctive logos, colours, typography and brand elements."],
                  ["04 • HANDOVER", "Brand Guidelines & Handover", "Deliver final brand assets, guidelines and usage instructions."],
                ].map(([stage, title, copy]) => (
                  <div key={stage} className="bg-navy-container rounded p-gutter-lg flex flex-col gap-gutter-sm border border-on-navy/10"><span className="type-mono-sm text-accent tabular-nums">{stage}</span><h3 className="type-title-lg text-on-navy">{title}</h3><p className="type-body-md text-on-navy-variant">{copy}</p></div>
                ))}
              </div>
            </div>
          </section>

          <section id="enquiry" className="bg-surface py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs max-w-2xl"><span className="type-eyebrow uppercase text-on-surface-variant">Launch or Rebrand</span><h2 className="type-headline-lg text-on-surface text-balance">Ready to build an identity your market remembers?</h2></div>
                <div className="cta-row flex flex-wrap gap-gutter-md"><a href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent type-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-state-change"><span>Book a Brand Consultation</span><Icon className="text-title-md">arrow_outward</Icon></a><Link href="/our-work" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-outline-variant bg-surface-container-low text-on-surface type-label-lg hover:border-primary transition-colors duration-state-change">Explore Case Studies</Link></div>
              </div>
            </div>
          </section>
        </main>

      </div>
    </>
  );
}
