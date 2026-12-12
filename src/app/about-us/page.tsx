"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const Icon = ({ children, className = "" }: { children: string; className?: string }) => (
  <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{children}</span>
);

const principles = [
  {
    number: "01",
    badge: "service-badge-performance",
    card: "service-card-performance",
    title: "Strategy Before Spend",
    copy: "We align on positioning, audience, and unit economics before a single dirham goes into paid media.",
  },
  {
    number: "02",
    badge: "service-badge-social",
    card: "service-card-social",
    title: "Creative That Converts",
    copy: "Strong visual identity and thumb-stopping motion work together to lower acquisition costs and build recall.",
  },
  {
    number: "03",
    badge: "service-badge-branding",
    card: "service-card-branding",
    title: "Radical Transparency",
    copy: "Weekly founder updates in plain language—what worked, what didn’t, and what we’re testing next.",
  },
] as const;

const team = [
  ["OM", "bg-navy text-accent", "Omar Al Maktoum", "Founder & Growth Lead", "10+ years scaling MENA consumer brands and high-intent B2B pipelines."],
  ["LK", "bg-accent text-on-accent", "Layla Khoury", "Creative Director", "Leads brand identity, packaging, and art direction across luxury & retail."],
  ["ZH", "bg-navy text-on-navy", "Zayd Haddad", "Head of Paid Media", "Architects Google, Meta, and TikTok acquisition systems built for ROI."],
  ["NS", "bg-surface-container-low border border-outline-variant text-on-surface", "Nadia Mansour", "Motion & Social Lead", "Directs short-form video, campaign reels, and social storytelling sprints."],
] as const;

export default function AboutUs() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    document.title = "AdWogi — About Us | Digital Marketing Agency in Dubai";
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
              <Link href="/" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">Home</Link>
              <Link href="/about-us" aria-current="page" className="font-label text-label-lg text-on-surface border-b-2 border-accent pb-1">About Us</Link>
              <Link href="/#services" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">Services</Link>
              <Link href="/#work" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">Our Work</Link>
              <Link href="/#blog" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">Insights</Link>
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
                <Link onClick={() => setMobileOpen(false)} href="/about-us" className="font-label text-label-lg text-on-surface py-gutter-xs border-b border-outline-variant">About Us</Link>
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
                <Link onClick={() => setMobileOpen(false)} href="/#work" className="font-label text-label-lg text-on-surface-variant py-gutter-xs border-b border-outline-variant">Our Work</Link>
                <Link onClick={() => setMobileOpen(false)} href="/#blog" className="font-label text-label-lg text-on-surface-variant py-gutter-xs border-b border-outline-variant">Insights</Link>
                <Link onClick={() => setMobileOpen(false)} href="/#contact" className="font-label text-label-lg text-on-surface-variant py-gutter-xs border-b border-outline-variant">Contact</Link>
              </div>
            </div>
          )}
        </header>

        <main id="main" className="flex-1">
          <section className="relative overflow-hidden bg-surface hero-dot-grid border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
              <div className="anim-orb-a absolute -top-24 -left-16 w-96 h-96 rounded-full bg-accent/25 blur-3xl" />
              <div className="anim-orb-b absolute top-12 right-0 w-[26rem] h-[26rem] rounded-full blur-3xl" style={{ background: "rgba(37, 99, 235, 0.14)" }} />
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
              <div className="lg:col-span-8 flex flex-col items-start gap-gutter-lg">
                <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full border border-outline-variant bg-surface-container-lowest">
                  <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                  <span className="font-mono text-mono-sm uppercase text-on-surface">About Us • Dubai, UAE</span>
                </div>
                <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">Built for founders who want clarity and scale.</h1>
                <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">AdWogi is a Dubai-based digital marketing and brand studio uniting sharp positioning, creative velocity, and performance media under one roof.</p>
              </div>
              <div className="lg:col-span-4 bg-navy text-on-navy rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                <span className="font-mono text-mono-xs uppercase text-accent">Studio Snapshot</span>
                <p className="font-title text-title-lg text-on-navy">Strategy, creative, and paid acquisition in one senior team.</p>
                <span className="font-mono text-mono-xs text-on-navy-variant">Serving UAE &amp; Global Brands Since 2021</span>
              </div>
            </div>
          </section>

          <section className="bg-navy text-on-navy py-gutter-xl">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
              {[
                ["40+", "text-accent", "UAE Founders Served"],
                ["120+", "text-on-navy", "Campaigns Launched"],
                ["4", "text-accent", "Core Growth Pillars"],
                ["24h", "text-on-navy", "Response Guarantee"],
              ].map(([value, color, label]) => (
                <div key={label} className="flex flex-col gap-gutter-xs">
                  <span className={`font-display text-display-lg-mobile md:text-display-lg ${color} tabular-nums`}>{value}</span>
                  <span className="font-mono text-mono-sm uppercase text-on-navy-variant">{label}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
                  <span className="font-mono text-mono-sm uppercase text-on-surface-variant">Our Story</span>
                  <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">No agency bloat. Just senior execution.</h2>
                </div>
                <div className="lg:col-span-7 flex flex-col gap-gutter-md font-body text-body-lg text-on-surface-variant">
                  <p>We started AdWogi in Dubai after seeing too many ambitious founders forced to split their growth between disconnected freelancers—one for branding, another for social reels, and an agency running ads without understanding the product.</p>
                  <p>Our model pairs brand craft with measurable acquisition so every campaign, landing page, and creative asset pulls in the same direction.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                {principles.map((item) => (
                  <article key={item.number} className={`${item.card} border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md`}>
                    <span className={`self-start font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded ${item.badge} tabular-nums`}>{item.number} • PRINCIPLE</span>
                    <h3 className="font-headline text-headline-md text-on-surface">{item.title}</h3>
                    <p className="font-body text-body-md text-on-surface-variant">{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm uppercase text-on-surface-variant">Leadership &amp; Studio</span>
                <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">Meet the growth desk.</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
                {team.map(([initials, colors, name, role, copy]) => (
                  <article key={name} className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                    <div className={`w-12 h-12 rounded-full ${colors} font-mono text-mono-sm flex items-center justify-center`}>{initials}</div>
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-lg text-on-surface">{name}</h3>
                      <span className="font-mono text-mono-xs uppercase text-on-surface-variant">{role}</span>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">{copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-surface py-section-sm">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
              <div className="bg-navy text-on-navy rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase text-accent">Ready to scale?</span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-navy">Let’s build your next growth chapter.</h2>
                </div>
                <div className="cta-row flex flex-wrap gap-gutter-md">
                  <Link href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-surface-container-lowest hover:text-on-surface transition-colors duration-150">
                    <span>Book a Strategy Call</span>
                    <Icon className="text-title-md">arrow_outward</Icon>
                  </Link>
                  <Link href="/#work" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-on-navy/30 text-on-navy font-label text-label-lg hover:border-accent hover:text-accent transition-colors duration-150">Explore Our Work</Link>
                </div>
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
                  <li><Link href="/about-us" className="text-on-navy">About Us</Link></li>
                  <li><Link href="/#work" className="hover:text-accent transition-colors">Our Work</Link></li>
                  <li><Link href="/#blog" className="hover:text-accent transition-colors">Insights</Link></li>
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
