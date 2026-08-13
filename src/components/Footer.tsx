import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { siteConfig, fullAddress, mapsLinkUrl, telUrl, mailUrl } from "@/lib/site-config";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

export default function Footer() {
  const tel = telUrl();
  const mail = mailUrl();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[linear-gradient(180deg,#2C0913_0%,#1D060C_100%)] text-cream-50">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <Image
                src="/brand/new-logo.jpg"
                alt="Beere Kesava & Brothers crest"
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <div className="leading-tight">
                <div className="font-[family-name:var(--font-display)] text-lg font-semibold text-cream-0">
                  Beere Kesava &amp; Brothers
                </div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-gold-300">
                  Silks &middot; Est. {siteConfig.since}
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-cream-100/75">
              Four generations of passion, precision, and pure silk craftsmanship
              &mdash; handwoven in Dharmavaram, worn across generations.
            </p>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">
              Explore
            </div>
            <ul className="mt-4 flex flex-col gap-3">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[14px] text-cream-100/80 transition-colors hover:text-gold-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">
              Visit Our Store
            </div>
            <a
              href={mapsLinkUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-start gap-2 text-[14px] leading-relaxed text-cream-100/80 transition-colors hover:text-gold-300"
            >
              <MapPin size={16} className="mt-0.5 flex-shrink-0 text-gold-500" />
              <span>{fullAddress()}</span>
            </a>
            <ul className="mt-4 flex flex-col gap-2">
              {tel && (
                <li>
                  <a href={tel} className="text-[14px] text-cream-100/80 hover:text-gold-300">
                    {siteConfig.contact.phone}
                  </a>
                </li>
              )}
              {mail && (
                <li>
                  <a href={mail} className="text-[14px] text-cream-100/80 hover:text-gold-300">
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gold-500/15 pt-8">
          <p className="text-[12.5px] leading-relaxed text-cream-100/60">
            <strong className="font-semibold text-cream-100/85">
              {siteConfig.brandName}
            </strong>{" "}
            is the retail brand name of{" "}
            <strong className="font-semibold text-cream-100/85">
              {siteConfig.legalName}
            </strong>
            , a registered {siteConfig.constitution.toLowerCase()} (Proprietor:{" "}
            {siteConfig.proprietor}) &mdash; GSTIN: {siteConfig.gstin}. Registered
            office: {fullAddress()}.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] text-cream-100/50">
              &copy; {year} {siteConfig.legalName}. All rights reserved.
            </p>
            <div className="flex gap-5">
              {LEGAL_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-[12px] text-cream-100/60 hover:text-gold-300"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
