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

export default function SocialMediaMarketing() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    document.title = "adwogi — Social Media Marketing | Digital Marketing Agency in Dubai";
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
                      <Link key={title} href={href} onClick={() => setServicesOpen(false)} aria-current={title === "Social Media Marketing" ? "page" : undefined} className={`block px-gutter-md py-gutter-sm rounded text-body-md ${title === "Social Media Marketing" ? "font-semibold text-on-surface bg-surface-container-low" : "text-on-surface hover:bg-surface-container-low"}`}>{title}</Link>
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
                      <Link key={title} onClick={() => { setServicesOpen(false); setMobileOpen(false); }} href={href} className={`pl-gutter-md font-body text-body-md py-gutter-xs ${title === "Social Media Marketing" ? "font-semibold text-on-surface" : "text-on-surface-variant"}`}>{title}</Link>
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
                  <span className="type-eyebrow uppercase text-on-surface tabular-nums">02 • Service / Social Media Marketing</span>
                </div>
                <h1 className="text-on-surface type-display-xl text-balance">Social presence that builds authority and demand.</h1>
                <p className="type-body-lg text-on-surface-variant max-w-prose text-pretty">Build a stronger social presence with strategic content, creative storytelling and consistent audience engagement. We help businesses in Dubai and across the GCC turn social media channels into valuable platforms for brand awareness, customer relationships and business growth.</p>
                <div className="cta-row flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent type-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-state-change">
                    <span>Plan Your Social Calendar</span>
                    <Icon className="text-title-md">arrow_outward</Icon>
                  </a>
                  <a href="/our-work" className="inline-flex items-center justify-center gap-gutter-lg px-gutter-lg py-gutter-md rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface type-label-lg hover:border-primary transition-colors duration-state-change">Explore Deliverables</a>
                </div>
              </div>

            </div>
          </section>
          <section className="bg-navy text-on-navy py-section-sm">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
              {[
                ["01 • Organic-to-Paid Flywheel", "Turn Content Into a Growth Channel", "Strategic organic content builds brand visibility and audience trust, while paid promotion helps extend your reach and connect with relevant potential customers."],
                ["02 • Brand Recall", "Build a Consistent Brand Identity", "Consistent visuals, messaging and storytelling create a recognisable brand experience across your social media channels, helping your business stay memorable."],
                ["03 • Inbound Pipeline", "Turn Engagement Into Enquiries", "Create content that answers customer questions, communicates your value and encourages meaningful conversations through comments, messages and enquiries."],
              ].map(([label, title, copy]) => (
                <div key={title} className="flex flex-col gap-gutter-sm border-t border-on-navy/20 pt-gutter-md"><span className="type-eyebrow uppercase text-accent">{label}</span><h2 className="type-title-lg text-on-navy">{title}</h2><p className="type-body-md text-on-navy-variant">{copy}</p></div>
              ))}
            </div>
          </section>

          <section id="deliverables" className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
                <div className="lg:col-span-7 flex flex-col gap-gutter-sm"><span className="type-eyebrow uppercase text-on-surface-variant">Key Deliverables</span><h2 className="text-on-surface type-display-lg text-balance">Complete Social Media Management, From Strategy to Execution.</h2></div>
                <p className="lg:col-span-5 type-body-md text-on-surface-variant">From content planning and creative production to community management, we handle the essential parts of your social media presence to keep your brand consistent, engaging and relevant.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                {[
                  ["01 • STRATEGY", "Content Strategy & Calendar", "Structured monthly programming balancing education, product proof, founder voice, and cultural moments.", ["Content pillars and monthly calendars", "Platform-specific content strategy", "Caption and copywriting", "Content planning and scheduling"], true],
                  ["02 • PRODUCTION", "Reels, Carousels & Creative Design", "Create engaging visual content that communicates your brand message, captures attention and encourages audience interaction.", ["Reels and short-form videos", "Carousel and static post design", "Creative concepts and storytelling", "Video editing and motion graphics"], false],
                  ["03 • GROWTH", "Community Management & Growth", "Build stronger relationships with your audience through consistent engagement, community management and performance analysis.", ["Comment and DM management", "Audience engagement", "Influencer and creator collaborations", "Monthly performance reporting"], false],
                ].map(([badge, title, copy, bullets, featured]) => (
                  <article key={String(title)} className={`${featured ? "service-card-social" : "bg-surface-container-low"} border border-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full`}>
                    <div className="flex flex-col gap-gutter-md"><span className={`self-start type-mono-sm px-gutter-sm py-gutter-xs rounded ${featured ? "service-badge-social" : "bg-navy text-on-navy"} tabular-nums`}>{badge}</span><h3 className="type-headline-md text-on-surface">{title}</h3><p className="type-body-md text-on-surface-variant">{copy}</p></div>
                    <ul className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-outline-variant type-body-md text-on-surface">{(bullets as readonly string[]).map(bullet => <li key={bullet}>• {bullet}</li>)}</ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-28 bg-navy text-on-navy rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
                <span className="type-eyebrow uppercase text-accent">HOW WE WORK</span>
                <h2 className="type-headline-lg text-on-navy text-balance">A Consistent Content System. A Stronger Social Presence.</h2>
                <p className="type-body-md text-on-navy-variant">Effective social media requires more than occasional posts. We follow a structured monthly process to plan, create, publish and manage content that keeps your brand active and connected with its audience.</p>
                <a href="/#contact" className="self-start inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-accent text-on-accent type-label-lg hover:bg-surface-container-lowest transition-colors"><span>Let's Talk →</span><Icon className="text-title-md">arrow_outward</Icon></a>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                {[
                  ["01", "Brand & Audience Discovery", "We understand your business, brand identity, target audience and competitors to establish a clear social media direction."],
                  ["02", "Strategy & Content Planning", "We develop content pillars and a monthly content calendar with platform-specific topics, formats and publishing schedules."],
                  ["03", "Content Creation & Approval", "Our team develops the month's creative assets, including reels, carousels, graphics and captions, for your review and approval."],
                  ["04", "Publish, Engage & Optimise", "We manage scheduled publishing, monitor audience engagement and review performance to identify opportunities for improvement."],
                ].map(([number, title, copy]) => (
                  <div key={number} className="bg-surface-container-lowest border border-outline-variant rounded p-gutter-lg flex gap-gutter-lg items-start"><span className="type-mono-sm px-gutter-sm py-gutter-xs rounded bg-surface-container-low text-on-surface tabular-nums shrink-0">{number}</span><div className="flex flex-col gap-gutter-xs"><h3 className="type-title-lg text-on-surface">{title}</h3><p className="type-body-md text-on-surface-variant">{copy}</p></div></div>
                ))}
              </div>
            </div>
          </section>

          <section id="enquiry" className="bg-surface py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
              <div className="bg-navy text-on-navy rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs max-w-2xl"><span className="type-eyebrow uppercase text-accent">READY FOR CONSISTENT GROWTH?</span><h2 className="type-headline-lg text-on-navy text-balance">Let’s turn your social channels into a growth asset.</h2>
                <p className="type-body-md text-on-navy/75 max-w-xl">
    Build a stronger brand presence, connect with the right audience and turn
    social engagement into meaningful business opportunities. Our strategic
    social media marketing helps businesses in Dubai and across the GCC grow
    with purpose.
  </p>
</div>
                <div className="cta-row flex flex-wrap gap-gutter-md"><Link href="/our-work" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-on-navy/30 text-on-navy type-label-lg hover:border-accent hover:text-accent transition-colors duration-state-change">See Our Work</Link></div>
              </div>
            </div>
          </section>
        </main>

      </div>
    </>
  );
}
