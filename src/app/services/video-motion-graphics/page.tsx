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

export default function VideoMotionGraphics() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    document.title = "AdWogi — Video & Motion Graphics | Digital Marketing Agency in Dubai";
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
                      <Link key={title} href={href} onClick={() => setServicesOpen(false)} aria-current={title === "Video & Motion Graphics" ? "page" : undefined} className={`block px-gutter-md py-gutter-sm rounded text-body-md ${title === "Video & Motion Graphics" ? "font-semibold text-on-surface bg-surface-container-low" : "text-on-surface hover:bg-surface-container-low"}`}>{title}</Link>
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
                      <Link key={title} onClick={() => { setServicesOpen(false); setMobileOpen(false); }} href={href} className={`pl-gutter-md font-body text-body-md py-gutter-xs ${title === "Video & Motion Graphics" ? "font-semibold text-on-surface" : "text-on-surface-variant"}`}>{title}</Link>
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
                  <span className="font-mono text-mono-sm uppercase text-on-surface tabular-nums">04 • Service / Video &amp; Motion Graphics</span>
                </div>
                <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">Motion that stops the scroll and explains the product.</h1>
                <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">From commercial brand films in Dubai to high-converting paid social ad creatives and 2D/3D product explainers—we produce video built for attention and retention.</p>
                <div className="cta-row flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a href="#enquiry" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-state-change"><span>Book a Production Brief</span><Icon className="text-title-md">arrow_outward</Icon></a>
                  <a href="#capabilities" className="inline-flex items-center justify-center gap-gutter-lg px-gutter-lg py-gutter-md rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg hover:border-primary transition-colors duration-state-change">See Production Specs</a>
                </div>
              </div>

              <aside className="lg:col-span-5 bg-navy text-on-navy rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
                <header className="flex items-center justify-between border-b border-on-navy/15 pb-gutter-md">
                  <div className="flex flex-col gap-gutter-xs"><span className="font-mono text-mono-xs uppercase text-accent">Studio Output</span><h2 className="font-title text-title-lg text-on-navy">Built for Every Screen</h2></div>
                  <span className="font-mono text-mono-xs px-gutter-sm py-gutter-xs rounded service-badge-video">4K / 9:16</span>
                </header>
                <div className="grid grid-cols-3 gap-gutter-sm text-center">
                  {[["3s", "Hook Window", "text-accent"], ["4K", "Master Cut", "text-on-navy"], ["48h", "Ad Cutdowns", "text-accent"]].map(([value, label, color]) => (
                    <div key={label} className="bg-navy-container rounded p-gutter-md flex flex-col gap-gutter-xs"><span className={`font-headline text-headline-md ${color} tabular-nums`}>{value}</span><span className="font-mono text-mono-xs text-on-navy-variant">{label}</span></div>
                  ))}
                </div>
                <p className="font-body text-body-md text-on-navy-variant">Every shoot delivers multi-aspect exports (16:9 web, 9:16 Reels/TikTok, 4:5 Meta feed) plus modular hook variations for paid testing.</p>
              </aside>
            </div>
          </section>
          <section id="capabilities" className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
                <div className="lg:col-span-7 flex flex-col gap-gutter-sm"><span className="font-mono text-mono-sm uppercase text-on-surface-variant">Key Deliverables</span><h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">Commercial craft meets performance velocity.</h2></div>
                <p className="lg:col-span-5 font-body text-body-md text-on-surface-variant">Whether you need a flagship brand film or 12 direct-response video hooks for Meta and TikTok, our crew handles direction through final color grade.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
                {[
                  ["01 • COMMERCIAL FILM", "videocam", "Brand & Product Films", "Cinema-grade hero videos for website headers, investor decks, and retail launches across Dubai.", true],
                  ["02 • PAID CREATIVE", "movie_edit", "Performance Ad Video & UGC", "Modular 15–30s vertical ads with multiple opening hooks, kinetic captions, and clear conversion CTAs.", false],
                  ["03 • MOTION GRAPHICS", "animation", "2D/3D Explainers & UI Motion", "Turn complex SaaS workflows, fintech products, or architectural concepts into crisp animated stories.", false],
                  ["04 • LAUNCH & EVENT", "live_tv", "Event Recaps & Founder Stories", "Same-week recap reels and executive interviews engineered for LinkedIn authority and press.", false],
                ].map(([badge, icon, title, copy, featured]) => (
                  <article key={String(title)} className={`${featured ? "service-card-video" : "bg-surface-container-low"} border border-outline-variant rounded p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md h-full`}>
                    <div className="flex items-center justify-between"><span className={`font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded ${featured ? "service-badge-video" : "bg-navy text-on-navy"} tabular-nums`}>{badge}</span><Icon className="text-on-surface">{String(icon)}</Icon></div><h3 className="font-headline text-headline-md text-on-surface">{title}</h3><p className="font-body text-body-md text-on-surface-variant">{copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl"><span className="font-mono text-mono-sm uppercase text-on-surface-variant">Production Workflow</span><h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">Scripted, shot, and delivered on schedule.</h2></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
                {[
                  ["01 • PRE-PRODUCTION", "Script & Storyboard", "Shot lists, casting, location scouting, and hook scripting locked before cameras roll.", false],
                  ["02 • PRODUCTION", "Shoot / Motion Design", "On-location Dubai filming or custom 2D/3D animation sprints with art direction.", false],
                  ["03 • POST", "Edit, Sound & Grade", "Pacing, motion typography, sound design, and color grading tailored to your brand system.", false],
                  ["04 • DELIVERY", "Multi-Ratio Cutdowns", "Clean masters plus vertical, square, and widescreen variants ready for paid & organic launch.", true],
                ].map(([stage, title, copy, dark]) => (
                  <div key={String(title)} className={`${dark ? "bg-navy text-on-navy border-navy" : "bg-surface-container-lowest border-outline-variant"} border rounded p-gutter-lg flex flex-col gap-gutter-sm h-full`}><span className={`font-mono text-mono-sm ${dark ? "text-accent" : "text-on-surface-variant"} tabular-nums`}>{stage}</span><h3 className={`font-title text-title-lg ${dark ? "text-on-navy" : "text-on-surface"}`}>{title}</h3><p className={`font-body text-body-md ${dark ? "text-on-navy-variant" : "text-on-surface-variant"}`}>{copy}</p></div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-surface-container-lowest border-b border-outline-variant py-section-sm">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {[
                ["https://lh3.googleusercontent.com/aida/ALJJyrAnTJQHx63C1o8d9_FHQXQNgugbzOP3vZbcL7p78zWadFLTk3RC0jStjN5o8oYU9oDw1dXDU0ztjAbG6vadq7Ns2pIV8M8Vqz02D9QCkpVEIBPTGcWjgOVh3oRkXOQtU28SFP7pvYE4yYobDQ7gfNQDLFrBQTU5xgbFtytz_mgxfovZIPKg_AmLiYErSGznd-nasxnqxJUTtbssm0cyTcuJd-23roFmlZP1jq-X829TOOri15HLS7LA3XQ", "Armaz commercial video frame", "Armaz Launch Film", "16:9 + 9:16 Cutdowns"],
                ["https://lh3.googleusercontent.com/aida/ALJJyrAiKQgyWVYc0s8FPz5CTLIHmfxHhrhtD2hn1eNyD6bbW_Vog1D3ZsERwPyfRGPX8lpvMcKuyVXSgmG25GWFIWhvcUwguuD5M8scc8V4f2PKxB9o0ObAJp_t2R8-zkXqdmqovtYEofmtSk69rTJ5DQNo0XO5HGt0NjpaPDHKOQEc-bZmbXPgjF1jjhV3uA1wC0jKFna5sBp5c5lf3AAbVLaJFjTiP8w4YtpvSYf1hJ6dNloD2taA_X4QbzwnMA", "Tahwiya motion graphics and product showcase", "Tahwiya Product Motion", "Explainer + Paid Hooks"],
              ].map(([src, alt, title, label]) => (
                <div key={title} className="bg-surface-container-low border border-outline-variant rounded overflow-hidden"><Image src={src} alt={alt} width={800} height={256} className="w-full h-64 object-cover border-b border-outline-variant" sizes="(max-width: 768px) 100vw, 50vw" /><div className="p-gutter-md flex items-center justify-between"><span className="font-title text-title-md text-on-surface">{title}</span><span className="font-mono text-mono-xs uppercase text-on-surface-variant">{label}</span></div></div>
              ))}
            </div>
          </section>

          <section id="enquiry" className="bg-surface py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
              <div className="bg-navy text-on-navy rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs max-w-2xl"><span className="font-mono text-mono-sm uppercase text-accent">Lights, Camera, ROI</span><h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-navy text-balance">Need video assets that actually convert?</h2></div>
                <div className="cta-row flex flex-wrap gap-gutter-md"><a href="mailto:connect@adwogi.com?subject=Video%20%26%20Motion%20Graphics%20Enquiry" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-surface-container-lowest hover:text-on-surface transition-colors duration-state-change"><span>Book a Production Call</span><Icon className="text-title-md">arrow_outward</Icon></a><Link href="/our-work" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-on-navy/30 text-on-navy font-label text-label-lg hover:border-accent hover:text-accent transition-colors duration-state-change">View Showreel Work</Link></div>
              </div>
            </div>
          </section>
        </main>

        <footer className="bg-navy text-on-navy border-t border-navy-container pt-section-sm pb-gutter-xl overflow-hidden">
          <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl">
              <div className="flex flex-col gap-gutter-md"><Link href="/" className="inline-flex items-center shrink-0" aria-label="AdWogi home"><Image src="/images/logo-5.png" alt="AdWogi" width={180} height={56} className="h-7 w-auto brightness-0 invert" /></Link><p className="font-body text-body-md text-on-navy-variant">Digital marketing agency in Dubai, UAE.</p></div>
              <div className="flex flex-col gap-gutter-md"><h4 className="font-mono text-mono-sm uppercase text-accent">Navigate</h4><ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant"><li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li><li><Link href="/about-us" className="hover:text-accent transition-colors">About Us</Link></li><li><Link href="/our-work" className="hover:text-accent transition-colors">Our Work</Link></li><li><Link href="/insights" className="hover:text-accent transition-colors">Insights</Link></li></ul></div>
              <div className="flex flex-col gap-gutter-md"><h4 className="font-mono text-mono-sm uppercase text-accent">Services</h4><ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant">{services.map(([title, href]) => <li key={title}><Link href={href} className={title === "Video & Motion Graphics" ? "text-on-navy" : "hover:text-accent transition-colors"}>{title}</Link></li>)}</ul></div>
              <div className="flex flex-col gap-gutter-md"><h4 className="font-mono text-mono-sm uppercase text-accent">Contact</h4><ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-navy-variant"><li><a href="mailto:connect@adwogi.com" className="hover:text-accent transition-colors">connect@adwogi.com</a></li><li>Dubai, UAE</li></ul></div>
            </div>
            <div className="pt-gutter-lg border-t border-on-navy/15 flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-mono text-mono-sm text-on-navy-variant"><span>© 2026 AdWogi. All rights reserved.</span><nav aria-label="Legal" className="flex items-center gap-gutter-lg"><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></nav></div>
          </div>
        </footer>
      </div>
    </>
  );
}
