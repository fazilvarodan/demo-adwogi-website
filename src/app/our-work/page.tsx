"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const Icon = ({ children, className = "" }: { children: string; className?: string }) => (
  <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{children}</span>
);

const ProjectMedia = ({
  media,
  image,
  alt,
  poster,
}: {
  media?: string;
  image: string;
  alt: string;
  poster?: string;
}) => {
  const mediaRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (media !== "video" || !mediaRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(mediaRef.current);
    return () => observer.disconnect();
  }, [media]);

  return (
    <div ref={mediaRef} className="relative aspect-[3/4] overflow-hidden bg-surface-container-low border border-outline-variant">
      {media === "video" ? (
        <video
          src={shouldLoad ? image : undefined}
          poster={poster}
          controls
          muted
          playsInline
          preload="none"
          className="absolute inset-0 h-full w-full object-contain"
          aria-label={alt}
        />
      ) : (
        <Image src={image} alt={alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-320" />
      )}
      <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 w-11 h-11 rounded-full border border-dashed border-on-navy/80 bg-surface-container-lowest/85 backdrop-blur-[2px] flex flex-col items-center justify-center font-mono text-[9px] leading-tight text-navy uppercase rotate-12">
        <span>DXB</span><span>2026</span>
      </span>
    </div>
  );
};

const projects = [
  ["branding", "تحوية", "01", "Branding & Packaging", "Visual identity, specialty roast packaging, and launch photography.", "/images/campaign-1.jpg", "تحوية specialty coffee packaging campaign"],
  ["social", "Armaz", "02", "Social Media & Content", "Seasonal desert lookbook, reels suite, and regional social rollout.", "/images/campaign-2.jpg", "Armaz desert editorial lookbook campaign"],
  ["performance", "Glain", "03", "Performance Marketing", "Full-funnel Meta & Google Shopping engine for luxury skincare.", "/images/campaign-3.jpg", "Glain luxury skincare campaign"],
  ["branding", "Armaz", "04", "Branding & Packaging", "Capsule collection creative direction and landing page experience.", "/images/campaign-4.jpg", "Armaz product launch campaign"],
  ["performance", "الصفوة", "05", "Performance Marketing", "High-intent Google Search & lead funnel for luxury residences.", "/images/campaign-5.jpg", "الصفوة real estate architectural campaign"],
  ["video", "تحوية", "06", "Video & Motion Graphics", "Hospitality content calendar, motion graphics, and launch reels.", "/images/campaign-6.jpg", "تحوية hospitality social campaign"],
  ["branding", "Armaz", "07", "Branding & Packaging", "Brand identity system and visual direction for Armaz.", "/works/images/branding/armaz-01.jpg", "Armaz branding project"],
  ["video", "Armaz", "08", "Video & Motion Graphics", "Motion graphics and visual storytelling for the Armaz brand.", "/works/video/motion-and-video/armaz-motion-video.mp4", "Armaz motion video", "video", "/works/images/branding/armaz-01.jpg"],
] as const;

export default function OurWork() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    document.title = "AdWogi — Our Work | Digital Marketing Agency in Dubai";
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

  const visibleProjects = filter === "all" ? projects : projects.filter(([category]) => category === filter);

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
              <Link href="/about-us" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">About Us</Link>
              <Link href="/#services" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">Services</Link>
              <Link href="/our-work" aria-current="page" className="font-label text-label-lg text-on-surface border-b-2 border-accent pb-1">Our Work</Link>
              <Link href="/#blog" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">Insights</Link>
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
                <Link onClick={() => setMobileOpen(false)} href="/our-work" className="font-label text-label-lg text-on-surface py-gutter-xs border-b border-outline-variant">Our Work</Link>
                <Link onClick={() => setMobileOpen(false)} href="/#blog" className="font-label text-label-lg text-on-surface-variant py-gutter-xs border-b border-outline-variant">Insights</Link>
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
                <span className="font-mono text-mono-sm uppercase text-on-surface">Our Work • Selected Campaigns</span>
              </div>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
                <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance max-w-4xl">Campaigns built to move markets.</h1>
                <p className="font-body text-body-lg text-on-surface-variant max-w-md">Brand identity, editorial direction, and paid acquisition work crafted for ambitious UAE &amp; regional brands.</p>
              </div>
              <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm" role="group" aria-label="Filter campaigns">
                {[
                  ["all", "All Projects"],
                  ["branding", "Branding & Packaging"],
                  ["performance", "Performance Marketing"],
                  ["social", "Social Media & Content"],
                  ["video", "Video & Motion Graphics"],
                ].map(([value, label]) => (
                  <button key={value} type="button" onClick={() => setFilter(value)} className={`px-gutter-md py-gutter-sm rounded-full font-mono text-mono-xs uppercase ${filter === value ? "bg-navy text-on-navy" : "border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"}`}>{label}</button>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
              {visibleProjects.map(([category, name, number, categoryLabel, copy, image, alt, media, poster]) => (
                <figure key={number} data-category={category} className="group bg-surface border border-outline-variant rounded overflow-hidden hover:border-navy transition-colors duration-150">
                  <div className="p-gutter-sm bg-surface-container-low">
                    <div className="stamp-frame">
                      <ProjectMedia media={media} image={image} alt={alt} poster={poster} />
                    </div>
                  </div>
                  <figcaption className="p-gutter-md border-t border-outline-variant flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-title text-title-lg text-on-surface">{name}</span>
                      <span className="font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded-full bg-surface-container-low text-on-surface tabular-nums">{number}</span>
                    </div>
                    <span className="font-mono text-mono-xs text-on-surface-variant uppercase">{categoryLabel}</span>
                    <p className="font-body text-body-md text-on-surface-variant pt-gutter-xs">{copy}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="bg-surface py-section-sm">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
              <div className="bg-navy text-on-navy rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase text-accent">Start Your Project</span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-navy">Want your brand in our next showcase?</h2>
                </div>
                <Link href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-surface-container-lowest hover:text-on-surface transition-colors duration-150 shrink-0">
                  <span>Book a Strategy Call</span>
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
                  <li><Link href="/our-work" className="text-on-navy">Our Work</Link></li>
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
