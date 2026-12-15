"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

const services = [
  ["Performance Marketing", "/services/performance-marketing"],
  ["Social Media Marketing", "/services/social-media-marketing"],
  ["Branding & Identity", "/services/branding-identity"],
  ["Video & Motion Graphics", "/services/video-motion-graphics"],
] as const;

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const resetNavigation = window.setTimeout(() => {
      setMobileOpen(false);
      setServicesOpen(false);
    }, 0);
    return () => window.clearTimeout(resetNavigation);
  }, [pathname]);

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

  const isServices = pathname.startsWith("/services/");
  const navClass = "font-label text-label-lg transition-colors duration-150";

  return (
    <header className="site-header sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant">
      <div className="site-header-inner max-w-7xl mx-auto h-20 flex items-center justify-between gap-gutter-lg">
        <Link href="/" className="inline-flex items-center shrink-0" aria-label="AdWogi home">
          <Image src="/images/logo-1.png" alt="AdWogi" width={180} height={56} priority className="h-7 w-auto" />
        </Link>
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-gutter-xl flex-1 justify-end">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={`${navClass} ${pathname === "/" ? "text-on-surface border-b-2 border-accent pb-1" : "text-on-surface-variant hover:text-on-surface"}`}>Home</Link>
          <Link href="/about-us" aria-current={pathname === "/about-us" ? "page" : undefined} className={`${navClass} ${pathname === "/about-us" ? "text-on-surface border-b-2 border-accent pb-1" : "text-on-surface-variant hover:text-on-surface"}`}>About Us</Link>
          <div className="relative">
            <button type="button" aria-expanded={servicesOpen} aria-haspopup="true" aria-controls="services-dropdown-menu" onClick={() => setServicesOpen(v => !v)} className={`inline-flex items-center gap-1 ${navClass} ${isServices ? "text-on-surface border-b-2 border-accent pb-1" : "text-on-surface-variant hover:text-on-surface"}`}>
              <span>Services</span>
            </button>
            {servicesOpen && (
              <div id="services-dropdown-menu" className="absolute left-0 top-full mt-gutter-sm w-64 bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-sm z-50 shadow-lg">
                {services.map(([title, href]) => (
                  <Link key={href} href={href} onClick={() => setServicesOpen(false)} aria-current={pathname === href ? "page" : undefined} className={`block px-gutter-md py-gutter-sm rounded text-body-md ${pathname === href ? "font-semibold text-on-surface bg-surface-container-low" : "text-on-surface hover:bg-surface-container-low"}`}>{title}</Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/our-work" aria-current={pathname === "/our-work" ? "page" : undefined} className={`${navClass} ${pathname === "/our-work" ? "text-on-surface border-b-2 border-accent pb-1" : "text-on-surface-variant hover:text-on-surface"}`}>Our Work</Link>
          <Link href="/insights" aria-current={pathname === "/insights" ? "page" : undefined} className={`${navClass} ${pathname === "/insights" ? "text-on-surface border-b-2 border-accent pb-1" : "text-on-surface-variant hover:text-on-surface"}`}>Insights</Link>
          <Link href="/#contact" className={`${navClass} text-on-surface-variant hover:text-on-surface`}>Contact</Link>
          <Link href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-150 whitespace-nowrap">
            <span>Book a Strategy Call</span>
            <ArrowUpRight className="size-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </nav>
        <button type="button" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-controls="mobile-nav" aria-expanded={mobileOpen} onClick={() => setMobileOpen(v => !v)} className="hamburger-button lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant text-on-surface hover:border-primary">
          <span className="hamburger-icon" aria-hidden="true" />
        </button>
      </div>
      {mobileOpen && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-gutter-lg py-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <Link onClick={() => setMobileOpen(false)} href="/" className="font-label text-label-lg text-on-surface py-gutter-xs border-b border-outline-variant">Home</Link>
            <Link onClick={() => setMobileOpen(false)} href="/about-us" className="font-label text-label-lg text-on-surface py-gutter-xs border-b border-outline-variant">About Us</Link>
            <div className="border-b border-outline-variant pb-gutter-xs">
              <button type="button" aria-expanded={servicesOpen} aria-controls="mobile-services" onClick={() => setServicesOpen(v => !v)} className="w-full flex items-center justify-between font-label text-label-lg text-on-surface py-gutter-xs">
                <span>Services</span>
              </button>
              {servicesOpen && (
                <div id="mobile-services" className="flex flex-col gap-gutter-xs pb-gutter-sm">
                  {services.map(([title, href]) => (
                    <Link key={href} onClick={() => { setServicesOpen(false); setMobileOpen(false); }} href={href} className={`pl-gutter-md font-body text-body-md py-gutter-xs ${pathname === href ? "font-semibold text-on-surface" : "text-on-surface-variant"}`}>{title}</Link>
                  ))}
                </div>
              )}
            </div>
            <Link onClick={() => setMobileOpen(false)} href="/our-work" className="font-label text-label-lg text-on-surface py-gutter-xs border-b border-outline-variant">Our Work</Link>
            <Link onClick={() => setMobileOpen(false)} href="/insights" className="font-label text-label-lg text-on-surface py-gutter-xs border-b border-outline-variant">Insights</Link>
            <Link onClick={() => setMobileOpen(false)} href="/#contact" className="font-label text-label-lg text-on-surface py-gutter-xs border-b border-outline-variant">Contact</Link>
            <Link onClick={() => setMobileOpen(false)} href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg mt-gutter-sm">
              <span>Book a Strategy Call</span>
              <ArrowUpRight className="size-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
