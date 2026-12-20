"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AdwogiIcon from "../components/AdwogiIcon";

const Icon = AdwogiIcon;

const principles = [
  {
    number: "01",
    badge: "service-badge-performance",
    card: "service-card-performance",
    title: "Strategy Before Spend",
    copy: "We understand your business, audience and objectives before recommending where to invest your marketing budget.",
  },
  {
    number: "02",
    badge: "service-badge-social",
    card: "service-card-social",
    title: "Creative That Converts",
    copy: "We create purposeful brand identities, visual content and campaigns that communicate your value and engage the right audience.",
  },
  {
    number: "03",
    badge: "service-badge-branding",
    card: "service-card-branding",
    title: "Transparency in Every Step",
    copy: "We keep communication clear, share progress and use performance insights to guide decisions and improve results",
  },
] as const;

export default function AboutUs() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.title = "adwogi — About Us | Digital Marketing Agency in Dubai";
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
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
                  <span className="type-eyebrow uppercase text-on-surface">ABOUT adwogi · KOCHI, INDIA · SERVING GCC</span>
                </div>
                <h1 className="text-on-surface type-display-xl text-balance">Built for business owners who want clarity and scale.</h1>
                <p className="type-body-lg text-on-surface-variant max-w-prose text-pretty">adwogi brings strategy, branding, creative production and performance marketing together to help businesses build stronger brands, connect with the right audiences and achieve meaningful growth.</p>
              </div>
              <div className="lg:col-span-4 bg-navy text-on-navy rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                <span className="type-mono-xs uppercase text-accent">Studio Snapshot</span>
                <p className="type-title-lg text-on-navy">Strategy, creative, and paid acquisition in one senior team.</p>
                <span className="type-mono-xs text-on-navy-variant">Serving UAE &amp; Global Brands Since 2021</span>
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
                  <span className={`${color} type-display-lg tabular-nums`}>{value}</span>
                  <span className="type-eyebrow uppercase text-on-navy-variant">{label}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
                  <span className="type-eyebrow uppercase text-on-surface-variant">Our Story</span>
                  <h2 className="text-on-surface type-display-lg text-balance">No agency bloat. Just senior execution.</h2>
                </div>
                <div className="lg:col-span-7 flex flex-col gap-gutter-md type-body-lg text-on-surface-variant">
                  <p>adwogi was built on the belief that effective marketing requires more than disconnected services. We bring strategy, branding, creative production and performance marketing together to help businesses communicate clearly, connect with their audiences and grow with purpose..</p>
                  <p>Our approach keeps every part of marketing connected — from the initial strategy to creative execution and campaign optimisation.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                {principles.map((item) => (
                  <article key={item.number} className={`${item.card} border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md`}>
                    <span className={`self-start type-mono-sm px-gutter-sm py-gutter-xs rounded ${item.badge} tabular-nums`}>{item.number} • PRINCIPLE</span>
                    <h3 className="type-headline-md text-on-surface">{item.title}</h3>
                    <p className="type-body-md text-on-surface-variant">{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-surface py-section-sm">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
              <div className="bg-navy text-on-navy rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="type-eyebrow uppercase text-accent">Ready to scale?</span>
                  <h2 className="type-headline-lg text-on-navy">Let’s build your next growth chapter.</h2>
                </div>
                <div className="cta-row flex flex-wrap gap-gutter-md">
                  <Link href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent type-label-lg hover:bg-surface-container-lowest hover:text-on-surface transition-colors duration-150">
                    <span>Let's Talk</span>
                    <Icon className="text-title-md">arrow_outward</Icon>
                  </Link>
                  <Link href="/our-work" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-on-navy/30 text-on-navy type-label-lg hover:border-accent hover:text-accent transition-colors duration-150">Explore Our Work</Link>
                </div>
              </div>
            </div>
          </section>
        </main>

      </div>
    </>
  );
}
