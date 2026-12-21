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
  ["branding", "G-SHOCK", "09", "Branding & Packaging", "Eid Al-Adha promotional campaign creative.", "/works/images/branding/G-SHOCK.jpg", "G-SHOCK Eid Al-Adha campaign"],
  ["branding", "Tamooriya", "10", "Branding & Packaging", "Date product campaign creative.", "/works/images/branding/tamooriya.jpg", "Tamooriya date campaign"],
  ["branding", "CASIO", "11", "Branding & Packaging", "Eid Al-Adha promotional campaign creative for CASIO.", "/works/images/branding/casio-eid-al-adha.webp", "CASIO Eid Al-Adha campaign"],
  ["branding", "Glain", "39", "Branding & Packaging", "Jewellery brand promotional creative for Glain.", "/works/images/branding/glain01.jpg", "Glain jewellery campaign 01"],
  ["branding", "CASIO", "12", "Branding & Packaging", "Eid Al-Adha promotional campaign for CASIO scientific calculators.", "/works/images/branding/casio-calculator-eid.webp", "CASIO Calculator Eid Al-Adha campaign"],
  ["branding", "PicPax", "13", "Branding & Packaging", "Creative campaign highlighting fatigue and visual storytelling for PicPax.", "/works/images/branding/picpax-fatigue.webp", "PicPax fatigue campaign"],
  ["branding", "Armaz", "40", "Branding & Packaging", "Sheila promotional campaign creative for Armaz.", "/works/images/branding/armazSheila-04.jpg", "Armaz Sheila campaign 04"],
  ["branding", "PicPax", "14", "Branding & Packaging", "Fitness campaign creative highlighting an active lifestyle for PicPax.", "/works/images/branding/picpax-ready-to-begin.webp", "PicPax Ready to Begin campaign"],
  ["branding", "V12 Number Plates", "41", "Branding & Packaging", "Promotional creative showcasing V12 Number Plates' vehicle registration number services.", "/works/images/branding/v12.jpg", "V12 Number Plates promotional creative"],
  ["branding", "PicPax", "15", "Branding & Packaging", "Creative campaign highlighting hormonal fluctuations and women's wellness for PicPax.", "/works/images/branding/picpax-hormonal-fluctuations.webp", "PicPax hormonal fluctuations campaign"],
  ["branding", "Tamooriya", "16", "Branding & Packaging", "Date product campaign creative showcasing Tamooriya dates.", "/works/images/branding/Utamooriya-02.jpg", "Tamooriya date campaign 02"],
  ["branding", "Tamooriya", "17", "Branding & Packaging", "Date product campaign creative showcasing Tamooriya dates.", "/works/images/branding/Utamooriya-03.webp", "Tamooriya date campaign 03"],
  ["branding", "Tamooriya", "36", "Branding & Packaging", "Promotional brand creative showcasing Tamooriya's date products.", "/works/images/branding/tamooriya01.jpg", "Tamooriya promotional campaign 01"],
  ["branding", "Tamooriya", "37", "Branding & Packaging", "Promotional campaign creative highlighting Tamooriya's date products.", "/works/images/branding/tamooriya04.jpg", "Tamooriya promotional campaign 04"],
  ["branding", "Tamooriya", "38", "Branding & Packaging", "Promotional creative featuring Tamooriya's date product range.", "/works/images/branding/tamooriya05.jpg", "Tamooriya promotional campaign 05"],


  ["video", "MUSK ELLOLO", "18", "Video & Motion Graphics", "Premium perfume brand motion graphics and visual storytelling for MUSK ELLOLO.", "/works/video/motion-and-video/muskellolo.motion-graphics.mp4", "MUSK ELLOLO perfume brand motion graphics", "video", ""],
  ["video", "Armaz", "08", "Video & Motion Graphics", "Motion graphics and visual storytelling for the Armaz brand.", "/works/video/motion-and-video/armaz-motion-video.mp4", "Armaz motion video", "video", "/works/images/branding/armaz-01.jpg"],
  ["video", "Glain", "15", "Video & Motion Graphics", "Motion graphics and visual storytelling for Glain.", "/works/video/motion-and-video/Launch_glain.mp4", "Glain motion graphics video", "video", ""],
  ["video", "MUSK ELLOLO", "19", "Video & Motion Graphics", "Royal Musk perfume motion graphics campaign for MUSK ELLOLO.", "/works/video/motion-and-video/muskellolo.royalmusk.mp4", "MUSK ELLOLO Royal Musk perfume video", "video", ""],
  ["video", "Glain", "20", "Video & Motion Graphics", "Ring motion graphics campaign for Glain.", "/works/video/motion-and-video/glain.ring.mp4", "Glain ring motion graphics", "video", ""],
  ["video", "MUSK ELLOLO", "21", "Video & Motion Graphics", "Royal Oud fragrance promotional motion graphics for MUSK ELLOLO.", "/works/video/motion-and-video/muskellolo.royaloud.mp4", "MUSK ELLOLO Royal Oud motion graphics", "video", ""],
  ["video", "MUSK ELLOLO", "22", "Video & Motion Graphics", "Royal Jasmine fragrance promotional motion graphics for MUSK ELLOLO.", "/works/video/motion-and-video/muskellolo.royal_jasmine_6.mp4", "MUSK ELLOLO Royal Jasmine motion graphics", "video", ""],
  ["video", "Glain", "23", "Video & Motion Graphics", "Anklet promotional motion graphics for Glain.", "/works/video/motion-and-video/glain.anklets.mp4", "Glain anklets motion graphics", "video", ""],
  ["video", "Pic Pax", "24", "Video & Motion Graphics", "Social media reel creative for Pic Pax, using motion and visual storytelling.", "/works/video/motion-and-video/picpax.reel.mp4", "PicPax social media reel", "video", ""],
  ["video", "Pic Pax", "25", "Video & Motion Graphics", "Social media reel creative for PicPax, highlighting the brand through motion and visual storytelling.", "/works/video/motion-and-video/picpax.rell01.mp4", "PicPax social media reel 02", "video", ""],
  ["video", "PicPax", "26", "Video & Motion Graphics", "Second social media reel creative for PicPax, using motion and visual storytelling.", "/works/video/motion-and-video/picpax.reel02.mp4", "PicPax social media reel 03", "video", ""],
  ["video", "Glain", "27", "Video & Motion Graphics", "Promotional motion graphics and visual storytelling for Glain.", "/works/video/motion-and-video/glain01.mp4", "Glain promotional motion graphics", "video", ""],
  ["video", "Plethora", "28", "Video & Motion Graphics", "Saudi-themed promotional motion graphics for Plethora's perfume brand.", "/works/video/motion-and-video/plethosaudi_4.mp4", "Plethora Saudi promotional video", "video", ""],
  ["video", "MUSK ELLOLO", "29", "Video & Motion Graphics", "Luxury perfume promotional motion graphics for MUSK ELLOLO.", "/works/video/motion-and-video/muskellol01.mp4", "MUSK ELLOLO perfume promotional video", "video", ""],
  ["video", "Armaz", "30", "Video & Motion Graphics", "Promotional motion graphics and brand storytelling for Armaz.", "/works/video/motion-and-video/armaz01.mp4", "Armaz promotional motion graphics", "video", ""],
  ["video", "Glain", "31", "Video & Motion Graphics", "Pendant jewellery promotional motion graphics for Glain.", "/works/video/motion-and-video/glainpendent.mp4", "Glain pendant promotional video", "video", ""],
  ["video", "MUSK ELLOLO", "32", "Video & Motion Graphics", "Evora fragrance promotional motion graphics for MUSK ELLOLO.", "/works/video/motion-and-video/muskellolo.evora.mp4", "MUSK ELLOLO Evora perfume promotional video", "video", ""],
  ["video", "MUSK ELLOLO", "33", "Video & Motion Graphics", "Lady Lulu perfume promotional motion graphics for MUSK ELLOLO.", "/works/video/motion-and-video/muskellolo.LadyLulu.mp4", "MUSK ELLOLO Lady Lulu perfume video", "video", ""],
  ["video", "Armaz", "34", "Video & Motion Graphics", "Promotional video showcasing Armaz through motion graphics and visual storytelling.", "/works/video/motion-and-video/armaz04.mp4", "Armaz promotional video 04", "video", ""],
  ["video", "Plethora", "35", "Video & Motion Graphics", "Flag-themed promotional motion graphics for Plethora.", "/works/video/motion-and-video/plethoFlag_1.mp4", "Plethora flag promotional video", "video", ""],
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
                  ["video", "Video & Motion Graphics"],
                ].map(([value, label]) => (
                  <button key={value} type="button" onClick={() => setFilter(value)} className={`px-gutter-md py-gutter-sm rounded-full type-mono-xs uppercase ${filter === value ? "bg-navy text-on-navy" : "border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"}`}>{label}</button>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-gutter-lg gap-y-gutter-xl">
              {visibleProjects.map(([category, name, , categoryLabel, , image, alt, media, poster]) => (
                <figure key={image} data-category={category} className="group min-w-0">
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
