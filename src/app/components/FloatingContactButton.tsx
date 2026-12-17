import Link from "next/link";
import AdwogiIcon from "./AdwogiIcon";

export default function FloatingContactButton() {
  return (
    <Link
      href="/#contact"
      aria-label="Go to the Contact section"
      className="contact-float fixed z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-success text-white shadow-lg hover:bg-navy transition-colors duration-150"
    >
      <AdwogiIcon className="text-[28px]">chat</AdwogiIcon>
    </Link>
  );
}
