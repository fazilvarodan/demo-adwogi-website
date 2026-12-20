import Link from "next/link";

const services = [
  ["Performance Marketing", "/services/performance-marketing"],
  ["Social Media Marketing", "/services/social-media-marketing"],
  ["Branding & Identity", "/services/branding-identity"],
  ["Video & Motion Graphics", "/services/video-motion-graphics"],
] as const;

export default function Footer() {
  return (
    <footer className="bg-navy text-on-navy border-t border-navy-container pt-section-sm pb-gutter-xl overflow-hidden">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <Link href="/" className="inline-flex items-center shrink-0" aria-label="adwogi home">
              <span className="text-accent text-title-lg font-bold">adwogi</span>
            </Link>
            <p className="font-body text-body-md text-on-navy-variant max-w-xs">
              adwogi is an integrated digital marketing agency based in India, helping businesses across the GCC build stronger brands and achieve measurable growth.
            </p>
          </div>
          <div className="flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm uppercase text-accent">Explore</span>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/about-us" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/our-work" className="hover:text-accent transition-colors">Our Work</Link></li>
            </ul>
          </div>
          <div className="flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm uppercase text-accent">Services</span>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md">
              {services.map(([title, href]) => (
                <li key={href}><Link href={href} className="hover:text-accent transition-colors">{title}</Link></li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm uppercase text-accent">Contact</span>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md">
              <li><a href="tel:+971500000000" className="hover:text-accent transition-colors">+971 50 000 0000</a></li>
              <li><a href="mailto:connect@adwogi.com" className="hover:text-accent transition-colors">connect@adwogi.com</a></li>
              
            </ul>
          </div>
        </div>
        <div className="pt-gutter-xl border-t border-navy-container flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-mono text-mono-xs text-on-navy-variant">© 2026 adwogi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
