"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import AdwogiIcon from "./components/AdwogiIcon";

const Icon = AdwogiIcon;

const campaigns = [
  ["تحوية","Brand & Packaging","/images/homepage/projects/project-01.png"],
  ["Armaz","Editorial & Social","/images/homepage/projects/project-02.png"],
  ["Glain","Paid Acquisition","/images/homepage/projects/project-03.png"],
  ["Armaz","Product Launch","/images/homepage/projects/project-04.png"],
  ["الصفوة","Real Estate Leads","/images/homepage/projects/project-05.png"],
  ["تحوية","Social & Motion","/images/homepage/projects/project-06.png"],
] as const;

const services = [
  ["01","Performance Marketing","performance","Google Ads, Meta Ads, paid campaigns and lead generation strategies designed to drive measurable business results.","/services/performance-marketing"],
  ["02","Social Media Marketing","social","Strategic content planning, social media management and creative campaigns that build brand presence and audience engagement.","/services/social-media-marketing"],
  ["03","Branding & Identity","branding","Brand strategy, positioning and visual identity systems that create distinctive and memorable brands.","/services/branding-identity"],
  ["04","Video & Motion Graphics","video","Creative video production and motion graphics that communicate brand stories and capture audience attention.","/services/video-motion-graphics"],
] as const;

const trustedBrands = ["EMAAR", "DAMAC", "JUMEIRAH", "NAKHEEL", "DP WORLD", "EMIRATES", "NOON"] as const;

export default function Home() {
  const [mobileOpen,setMobileOpen]=useState(false);
  const [strategyOpen,setStrategyOpen]=useState(false);
  const [workIndex,setWorkIndex]=useState(1);
  const [formStatus,setFormStatus]=useState("Replies within 1 business day.");
  const workTrack=useRef<HTMLDivElement>(null);

  useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==="Escape"){setMobileOpen(false);setStrategyOpen(false)}};document.addEventListener("keydown",close);return()=>document.removeEventListener("keydown",close)},[]);

  useEffect(()=>{
    if(!mobileOpen)return;
    const previousOverflow=document.body.style.overflow;
    document.body.style.overflow="hidden";
    return()=>{document.body.style.overflow=previousOverflow};
  },[mobileOpen]);

  const scrollWork=(direction:number)=>{
    const track=workTrack.current;if(!track?.firstElementChild)return;
    const step=track.firstElementChild.getBoundingClientRect().width+24;
    track.scrollBy({left:direction*step,behavior:"smooth"});
  };
  const updateWork=()=>{
    const track=workTrack.current;if(!track?.firstElementChild)return;
    const step=track.firstElementChild.getBoundingClientRect().width+24;
    setWorkIndex(Math.min(6,Math.max(1,Math.round(track.scrollLeft/step)+1)));
  };
  const prefill=(service:string)=>{
    const select=document.getElementById("service-select") as HTMLSelectElement|null;
    if(select)select.value=service;
  };
  const submitEnquiry=async (e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const form=e.currentTarget;
    const formData=new FormData(form);
    setFormStatus("Sending your enquiry…");

    try {
      const response=await fetch("/api/contact",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          name:String(formData.get("Full name")||"").trim(),
          email:String(formData.get("Work email")||"").trim(),
          phone:String(formData.get("Phone / WhatsApp")||"").trim(),
          service:String(formData.get("Service required")||"").trim(),
          message:String(formData.get("Project details")||"").trim(),
          url:window.location.href,
        }),
      });
      const result=await response.json().catch(()=>null);
      if(!response.ok)throw new Error(result?.error||"Unable to send your enquiry.");

      form.reset();
      setFormStatus("Thanks — your enquiry has been sent.");
    } catch(error) {
      setFormStatus(error instanceof Error?error.message:"Unable to send your enquiry.");
    }
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-gutter-md focus:py-gutter-sm focus:rounded-full focus:bg-accent focus:text-on-accent font-label text-label-lg">Skip to content</a>
      <div className="min-h-[1024px] flex flex-col">
        <main id="main" className="flex-1">
          <section id="top" className="relative overflow-hidden bg-surface hero-dot-grid border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden"><div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-accent/20 blur-3xl anim-orb-a"/><div className="absolute top-1/4 right-[-80px] w-64 h-64 rounded-full bg-navy/10 blur-3xl anim-orb-b"/><div className="absolute bottom-[-100px] left-1/2 w-80 h-80 rounded-full bg-accent/10 blur-3xl anim-orb-c"/></div>
            <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl"><div className="max-w-6xl mx-auto">
              <div className="flex flex-col items-start gap-gutter-lg"><div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full border border-outline-variant bg-surface-container-lowest"><span className="w-2 h-2 rounded-full bg-accent anim-beacon"/><span className="font-mono text-mono-sm uppercase text-on-surface">INTEGRATED DIGITAL MARKETING AGENCY · GCC</span></div><h1 className="text-display-xl-mobile md:text-display-xl text-on-surface text-balance font-medium md:leading-[84px] leading-[34px] md:tracking-[-3.2px] tracking-[-1.1px]">Digital Marketing Agency for Businesses Across the GCC</h1><p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">Based in India, adwogi brings strategy, branding, creative execution and performance marketing together to help businesses in Dubai and across the GCC build stronger brands, reach the right audiences and achieve measurable growth.</p><div className="home-hero-actions flex flex-wrap items-center gap-gutter-md pt-gutter-xs"><a href="#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-150"><span>Get Your Free Growth Plan</span><Icon className="text-title-md">arrow_outward</Icon></a><a href="#work" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-primary bg-surface-container-lowest text-on-surface font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-150"><span>Explore Our Work</span><Icon className="text-title-md">arrow_outward</Icon></a></div><p className="font-mono text-mono-sm text-on-surface-variant pt-gutter-xs">Trusted by 40+ UAE founders &amp; scaling brands • 24h response</p></div>
            </div></div>
          </section>

          <section aria-label="Trusted by growing brands" className="bg-navy text-on-navy py-gutter-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col md:flex-row md:items-center gap-gutter-lg md:gap-gutter-xl">
              <p className="font-mono text-mono-sm uppercase tracking-wider text-accent shrink-0 md:w-44">Trusted by growing brands</p>
              <div className="trusted-brands-marquee min-w-0 flex-1 overflow-hidden">
                <div className="trusted-brands-track flex w-max items-center">
                  {Array.from({ length: 4 }, (_, sequence) => (
                    <div
                      key={sequence}
                      aria-hidden={sequence > 0 ? true : undefined}
                      role="list"
                      className="trusted-brands-sequence flex shrink-0 items-center gap-gutter-md pr-gutter-md"
                    >
                      {trustedBrands.map((brand) => (
                        <span key={brand} role="listitem" className="font-display text-title-lg uppercase tracking-tight text-on-navy whitespace-nowrap">
                          {brand}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="work" className="bg-surface-container-lowest border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl"><div className="flex flex-col gap-gutter-sm"><span className="font-mono text-mono-sm uppercase text-on-surface-variant">Our Work</span><h2 className="text-display-lg-mobile md:text-display-lg text-on-surface text-balance font-medium md:leading-[66px] leading-[34px] md:tracking-[-2.2px] tracking-[-0.9px]">Campaigns that create real impact.</h2></div><div className="flex items-center gap-gutter-md shrink-0"><span aria-live="polite" className="font-mono text-mono-sm text-on-surface tabular-nums mr-gutter-xs">0{workIndex} / 06</span><button type="button" aria-label="Previous campaign" onClick={()=>scrollWork(-1)} className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-outline-variant bg-surface text-on-surface hover:bg-navy hover:text-on-navy hover:border-navy transition-colors duration-150"><Icon>arrow_back</Icon></button><button type="button" aria-label="Next campaign" onClick={()=>scrollWork(1)} className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-outline-variant bg-surface text-on-surface hover:bg-navy hover:text-on-navy hover:border-navy transition-colors duration-150"><Icon>arrow_forward</Icon></button></div></div>
              <div ref={workTrack} onScroll={updateWork} tabIndex={0} role="region" aria-label="Campaign portfolio" className="flex items-stretch gap-gutter-lg overflow-x-auto snap-x snap-mandatory no-scrollbar pb-gutter-sm">
                {campaigns.map(([name,category,image],i)=>(
                  <figure key={image} className="group flex shrink-0 flex-col w-72 sm:w-80 lg:w-[calc((100%_-_3rem)/3)] snap-start overflow-hidden rounded border border-outline-variant bg-surface-container-lowest transition-all duration-200 hover:-translate-y-1 hover:border-navy hover:shadow-md">
                    <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-low">
                      <Image src={image} alt={`${name} ${category} campaign`} fill sizes="(max-width:640px) 288px,(max-width:1024px) 320px,33vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"/>
                    </div>
                    <figcaption className="flex h-[88px] shrink-0 items-center border-t border-outline-variant px-gutter-md">
                      <div className="flex min-w-0 flex-col gap-gutter-xs">
                        <span className="font-title text-title-md text-on-surface">{name}</span>
                        <span className="font-mono text-mono-xs text-on-surface-variant">{category}</span>
                      </div>
                      <span className="shrink-0 rounded-full bg-surface-container-low px-gutter-sm py-gutter-xs font-mono text-mono-sm text-on-surface tabular-nums">0{i+1}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section id="services" className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end mb-gutter-xl"><div className="lg:col-span-7 flex flex-col gap-gutter-sm"><span className="font-mono text-mono-sm uppercase text-on-surface-variant">What we do</span><h2 className="text-display-lg-mobile md:text-display-lg text-on-surface text-balance font-medium md:leading-[66px] leading-[34px] md:tracking-[-2.2px] tracking-[-0.9px]">Strategic Thinking. Creative Execution. Measurable Growth.</h2></div><div className="lg:col-span-5 flex flex-col gap-gutter-md"><p className="font-body text-body-md text-on-surface-variant text-pretty">We combine strategy, creativity and performance marketing to help businesses build stronger brands and reach the right customers.</p><p className="font-body text-body-md text-on-surface-variant text-pretty">From brand identity to digital campaigns, we create marketing solutions that move businesses forward.</p></div></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">{services.map(([num,title,theme,desc,href])=><article key={title} className={`h-full service-card-${theme} border border-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-xl hover:border-navy hover:-translate-y-1 transition-all duration-150`}><header className="flex items-center justify-between"><span className={`font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded service-badge-${theme} tabular-nums`}>{num}</span>{theme==="performance"||theme==="social"||theme==="branding"||theme==="video"?<Link href={href} aria-label={`View ${title}`} className="w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest flex items-center justify-center text-on-surface hover:bg-navy hover:text-on-navy hover:border-navy transition-colors duration-150"><Icon className="text-title-md">north_east</Icon></Link>:<a href="#contact" onClick={()=>prefill(title)} aria-label={`Discuss ${title}`} className="w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest flex items-center justify-center text-on-surface hover:bg-navy hover:text-on-navy hover:border-navy transition-colors duration-150"><Icon className="text-title-md">north_east</Icon></a>}</header><div className="flex flex-col gap-gutter-sm"><h3 className="font-headline text-headline-md text-on-surface">{title}</h3><p className="font-body text-body-md text-on-surface-variant text-pretty">{desc}</p></div><footer className="pt-gutter-md border-t border-outline-variant">{theme==="performance"||theme==="social"||theme==="branding"||theme==="video"?<Link href={href} className="font-label text-label-lg text-on-surface hover:text-on-surface-variant transition-colors duration-150">Explore service →</Link>:<a href="#contact" onClick={()=>prefill(title)} className="font-label text-label-lg text-on-surface hover:text-on-surface-variant transition-colors duration-150">Get a quote →</a>}</footer></article>)}</div>
            </div>
          </section>

          <section id="why" className="bg-paper text-on-paper border-b border-outline-variant py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg"><span className="font-mono text-mono-sm uppercase text-on-paper-variant">GCC · DUBAI, UAE · DIGITAL MARKETING AGENCY</span><h3 className="font-headline text-headline-md text-on-paper">Why adwogi</h3><h2 className="text-display-lg-mobile md:text-display-lg text-on-paper font-medium md:leading-[66px] leading-[34px] md:tracking-[-2.2px] tracking-[-0.9px]">Marketing That Works as One Connected Strategy.</h2><p className="font-body text-body-lg text-on-paper-variant max-w-prose text-pretty">We bring strategy, creative and paid media together to help UAE founders and businesses build stronger brands and attract the right customers.</p>
                <ul className="w-full border-t border-on-paper/20 divide-y divide-on-paper/15">{[
                  ["Strategy before execution","We understand your business, audience, market and objectives before recommending the right marketing approach."],
                  ["Brand and performance together","Your brand identity, content, advertising and customer experience should communicate one consistent message."],
                  ["Measurement that guides decisions","We track performance, understand what works, and continuously improve your marketing based on meaningful business metrics."]
                ].map(([title,desc])=><li key={title} className="py-gutter-lg flex items-start gap-gutter-md"><span className="w-8 h-8 rounded-full bg-navy text-accent flex items-center justify-center shrink-0 mt-0.5"><Icon className="text-title-md">auto_awesome</Icon></span><div className="flex flex-col gap-gutter-xs"><strong className="font-title text-title-lg text-on-paper">{title}</strong><span className="font-body text-body-md text-on-paper-variant">{desc}</span></div></li>)}</ul>
                <Link href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-150"><span>Let&apos;s Talk</span><Icon className="text-title-md">arrow_outward</Icon></Link>
              </div>
              <div className="lg:col-span-6 lg:sticky lg:top-24"><div className="bg-navy text-on-navy border border-navy-container rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"><div className="flex flex-col gap-gutter-xs"><span className="font-mono text-mono-sm uppercase text-accent">How we work</span><h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-navy">Our Process</h2></div><ol className="border-t border-on-navy/15 divide-y divide-on-navy/15">{[["01","Discover","Understand your goals, audience, competitors and current marketing."],["02","Plan","Develop a marketing strategy based on your objectives, market opportunities, budget and priorities."],["03","Create & Launch","Build the creative and campaigns, review them together and check tracking before launch."],["04","Measure & Improve","Analyse results, identify opportunities and optimise marketing activities to improve business performance."]].map(([num,title,desc])=><li key={title} className="py-gutter-lg grid grid-cols-12 gap-gutter-md items-start"><span className="col-span-2 font-mono text-mono-sm text-accent tabular-nums pt-1">{num}</span><div className="col-span-10 flex flex-col gap-gutter-xs"><strong className="font-title text-title-lg text-on-navy">{title}</strong><span className="font-body text-body-md text-on-navy-variant">{desc}</span></div></li>)}</ol></div></div>
            </div>
          </section>

          <section id="contact" className="bg-surface py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl"><div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shadow-sm">
              <div className="bg-navy text-on-navy px-gutter-lg md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md"><div className="flex flex-col"><h2 className="text-display-lg-mobile md:text-display-lg text-on-navy text-balance font-medium md:leading-[66px] leading-[34px] md:tracking-[-2.2px] tracking-[-0.9px]">Let’s grow <span className="text-accent">your business.</span></h2></div><p className="font-body text-body-md text-on-navy-variant max-w-md">Choose how you’d like to connect with our growth team—call, WhatsApp, email, or fill out the quick brief.</p></div>
              <div className="p-gutter-lg md:p-gutter-xl bg-surface flex flex-col gap-gutter-lg"><div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {[["call","Direct Call","Intl. Supported","+971 50 000 0000","tel:+971500000000","Connect directly with our team to discuss your business goals and marketing requirements."],["chat","WhatsApp","Fastest","Message on WhatsApp →","https://wa.me/971500000000","Have a quick conversation with our team. Share your ideas, requirements or project details."],["mail","Email","24h Reply","connect@adwogi.com →","mailto:connect@adwogi.com?subject=Strategy%20Call","Send us your project brief, business requirements or marketing enquiries. We'll get back to you."],["calendar_month","Book a Meeting","Coming Soon","Open Calendar →","https://cal.com/adwogi/strategy-call","Schedule a one-to-one discussion with our team to explore how we can support your business growth."]].map(([icon,title,badge,action,href,desc])=>{
                    const isUnavailable=title==="Book a Meeting";
                    const external=href.startsWith("http");
                    const cardContent=<><div className="flex items-start justify-between gap-gutter-sm"><span className={`w-10 h-10 rounded-full ${title==="WhatsApp"?"bg-success text-on-primary":title==="Email"?"bg-navy text-on-navy":isUnavailable?"bg-surface-container-low border border-outline-variant text-on-surface":"bg-accent text-on-accent"} flex items-center justify-center shrink-0`}><Icon className="text-title-md">{icon}</Icon></span><span className={`font-mono text-mono-xs px-gutter-sm py-gutter-xs rounded-full ${title==="Direct Call"?"bg-navy text-on-navy":isUnavailable?"bg-surface-container-low text-on-surface-variant":"bg-surface-container-low text-on-surface"} uppercase`}>{badge}</span></div><div className="flex flex-col gap-gutter-xs"><strong className="font-title text-title-lg text-on-surface">{title}</strong><p className="font-body text-body-md text-on-surface-variant">{desc}</p></div><span className={`font-label text-label-lg ${isUnavailable?"text-on-surface-variant":"text-on-surface group-hover:underline"}`} aria-disabled={isUnavailable||undefined}>{action}</span></>;
                    const cardClassName="group bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-md";
                    if(isUnavailable)return <div key={title} role="group" aria-label={`${title}, ${badge}`} aria-disabled="true" className={`${cardClassName} cursor-not-allowed`}>{cardContent}</div>;
                    return <a key={title} href={href} target={external?"_blank":undefined} rel={external?"noopener noreferrer":undefined} className={`${cardClassName} hover:border-navy transition-colors duration-150`}>{cardContent}</a>;
                  })}
                </div>
                <div id="expanded-form-card" className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"><div className="flex items-center justify-between pb-gutter-sm border-b border-outline-variant"><div className="flex items-center gap-gutter-sm"><Icon className="text-title-md text-on-surface">edit_note</Icon><span className="font-title text-title-md text-on-surface">Quick Brief</span></div><span className="font-mono text-mono-xs px-gutter-sm py-gutter-xs rounded-full bg-accent text-on-accent uppercase">60 Sec</span></div>
                  <form onSubmit={submitEnquiry} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs"><span className="font-mono text-mono-xs uppercase text-on-surface-variant">Full name *</span><input id="contact-full-name" name="Full name" required autoComplete="name" placeholder="Tariq Al Mansoori" className="w-full rounded bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"/></label>
                    <label className="flex flex-col gap-gutter-xs"><span className="font-mono text-mono-xs uppercase text-on-surface-variant">Work email *</span><input type="email" name="Work email" required autoComplete="email" placeholder="you@company.ae" className="w-full rounded bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"/></label>
                    <label className="flex flex-col gap-gutter-xs"><span className="font-mono text-mono-xs uppercase text-on-surface-variant">Phone / WhatsApp *</span><input type="tel" name="Phone / WhatsApp" required autoComplete="tel" placeholder="+971 50 000 0000" className="w-full rounded bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"/></label>
                    <label className="flex flex-col gap-gutter-xs"><span className="font-mono text-mono-xs uppercase text-on-surface-variant">Service needed *</span><select name="Service required" id="service-select" required className="w-full rounded bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"><option value="">Select a service</option>{services.map(([,title])=><option key={title}>{title}</option>)}</select></label>
                    <label className="sm:col-span-2 flex flex-col gap-gutter-xs"><span className="font-mono text-mono-xs uppercase text-on-surface-variant">Brief project note (optional)</span><textarea name="Project details" rows={2} placeholder="Your goal, timeline, or website…" className="w-full rounded bg-surface border border-outline-variant px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"/></label>
                    <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs"><button type="submit" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-150"><span>Submit Enquiry</span><Icon className="text-title-md">arrow_outward</Icon></button><p role="status" className="font-body text-body-md text-on-surface-variant">{formStatus}</p></div>
                  </form>
                </div>
              </div><div className="pt-gutter-md border-t border-outline-variant flex items-center font-mono text-mono-xs text-on-surface-variant"><span>40+ UAE Founders Served</span></div></div>
            </div></div>
          </section>

        </main>

      </div>
      {strategyOpen&&<div role="dialog" aria-modal="true" aria-labelledby="strategy-modal-title" onMouseDown={e=>{if(e.target===e.currentTarget)setStrategyOpen(false)}} className="fixed inset-0 z-50 bg-navy/70 backdrop-blur-sm p-gutter-md flex items-center justify-center"><div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface-container-lowest border border-outline-variant rounded-lg shadow-xl"><div className="bg-navy text-on-navy px-gutter-lg py-gutter-lg flex items-start justify-between gap-gutter-md"><div className="flex flex-col gap-gutter-xs"><div className="inline-flex items-center gap-gutter-sm"><span className="w-2 h-2 rounded-full bg-accent"/><span className="font-mono text-mono-xs uppercase text-accent">Strategy Call • Dubai &amp; Global</span></div><h2 id="strategy-modal-title" className="font-headline text-headline-md text-on-navy">Book a Strategy Call</h2><p className="font-body text-body-md text-on-navy-variant">Choose how you’d like to connect with our growth team.</p></div><button type="button" aria-label="Close modal" onClick={()=>setStrategyOpen(false)} className="w-10 h-10 rounded-full border border-on-navy/20 text-on-navy hover:bg-accent hover:text-on-accent hover:border-accent flex items-center justify-center shrink-0 transition-colors duration-150"><Icon className="text-title-md">close</Icon></button></div><div className="p-gutter-lg flex flex-col gap-gutter-lg bg-surface"><div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">{[["call","Direct Call","+971 50 000 0000","tel:+971500000000"],["chat","WhatsApp","Message on WhatsApp →","https://wa.me/971500000000"],["mail","Email","connect@adwogi.com →","mailto:connect@adwogi.com?subject=Strategy%20Call"],["calendar_month","Book a Meeting","Open Calendar →","https://cal.com/adwogi/strategy-call"]].map(([icon,title,action,href])=><a key={title} href={href} target={href.startsWith("http")?"_blank":undefined} rel={href.startsWith("http")?"noopener noreferrer":undefined} className="group bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm hover:border-navy transition-colors duration-150"><span className="w-9 h-9 rounded-full bg-accent text-on-accent flex items-center justify-center"><Icon className="text-title-md">{icon}</Icon></span><strong className="font-title text-title-md text-on-surface">{title}</strong><span className="font-mono text-mono-xs text-on-surface-variant">{action}</span></a>)}</div><button type="button" onClick={()=>{setStrategyOpen(false);document.getElementById("contact")?.scrollIntoView({behavior:"smooth"});window.setTimeout(()=>document.getElementById("contact-full-name")?.focus({preventScroll:true}),300)}} className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-150">Fill Out the Quick Brief <Icon className="text-title-md">arrow_outward</Icon></button></div></div></div>}
    </>
  );
}
