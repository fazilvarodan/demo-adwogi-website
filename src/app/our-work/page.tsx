"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import AdwogiIcon from "../components/AdwogiIcon";

const Icon = AdwogiIcon;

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
    <div ref={mediaRef} className="relative aspect-[3/4] overflow-hidden bg-surface-container-low">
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
    document.title = "adwogi — Our Work | Digital Marketing Agency in Dubai";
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
            <Link href="/" className="inline-flex items-center shrink-0" aria-label="adwogi home">
              <Image src="/images/logo-1.png" alt="adwogi" width={180} height={56} className="h-7 w-auto" />
            </Link>
            <button type="button" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen} aria-controls="mobile-nav" onClick={() => setMobileOpen(v => !v)} className="hamburger-button lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant text-on-surface hover:border-primary">
              <span className="hamburger-icon" aria-hidden="true" />
            </button>
            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-gutter-xl flex-1 justify-end">
              <Link href="/" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">Home</Link>
              <Link href="/about-us" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">About Us</Link>
              <Link href="/#services" className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150">Services</Link>
              <Link href="/our-work" aria-current="page" className="font-label text-label-lg text-on-surface border-b-2 border-accent pb-1">Our Work</Link>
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
                    <span>Services</span>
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
                <span className="type-eyebrow uppercase text-on-surface">Our Work • Selected Campaigns</span>
              </div>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
                <h1 className="text-on-surface type-display-xl text-balance max-w-4xl">Campaigns built to move markets.</h1>
                <p className="type-body-lg text-on-surface-variant max-w-md">Explore how we bring brand strategy, creative execution and digital marketing together to build distinctive brand experiences and support business growth across different industries.</p>
              </div>
              <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm" role="group" aria-label="Filter campaigns">
                {[
                  ["all", "All Projects"],
                  ["branding", "Branding & Packaging"],
                  ["performance", "Performance Marketing"],
                  ["social", "Social Media & Content"],
                  ["video", "Video & Motion Graphics"],
                ].map(([value, label]) => (
                  <button key={value} type="button" onClick={() => setFilter(value)} className={`px-gutter-md py-gutter-sm rounded-full type-mono-xs uppercase ${filter === value ? "bg-navy text-on-navy" : "border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"}`}>{label}</button>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-gutter-lg gap-y-gutter-xl">
              {visibleProjects.map(([category, name, number, categoryLabel, , image, alt, media, poster]) => (
                <figure key={number} data-category={category} className="group min-w-0">
                  <ProjectMedia media={media} image={image} alt={alt} poster={poster} />
                  <figcaption className="pt-gutter-md flex flex-col gap-gutter-xs">
                    <span className="type-title-lg text-on-surface">{name}</span>
                    <span className="type-metadata text-on-surface-variant uppercase">{categoryLabel}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="bg-surface py-section-sm">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
              <div className="bg-navy text-on-navy rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="type-eyebrow uppercase text-accent">Start Your Project</span>
                  <h2 className="type-headline-lg text-on-navy">Want your brand in our next showcase?</h2>
                </div>
                <Link href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent type-label-lg hover:bg-surface-container-lowest hover:text-on-surface transition-colors duration-150 shrink-0">
                  <span>Let's Talk</span>
                  <Icon className="text-title-md">arrow_outward</Icon>
                </Link>
              </div>
            </div>
          </section>
        </main>

      </div>
    </>
  );
}
