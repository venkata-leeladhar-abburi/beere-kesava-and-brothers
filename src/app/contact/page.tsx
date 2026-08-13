import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle, ArrowRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import {
  siteConfig,
  fullAddress,
  mapsEmbedUrl,
  mapsLinkUrl,
  whatsappUrl,
  telUrl,
  mailUrl,
} from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us | Beere Kesava & Brothers",
  description:
    "Visit or reach Beere Kesava & Brothers Silks in Dharmavaram, Andhra Pradesh — address, directions, and contact details.",
};

export default function ContactPage() {
  const wa = whatsappUrl("Hello! I'd like to know more about your sarees.");
  const tel = telUrl();
  const mail = mailUrl("Website enquiry");
  const hasAnyDirectContact = Boolean(wa || tel || mail);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
      <div className="max-w-2xl">
        <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-700">
          Contact Us
        </span>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-tight text-burgundy-900 md:text-4xl">
          We&apos;d love to see you in Dharmavaram
        </h1>
        <p className="mt-5 text-[15.5px] leading-[1.85] text-ink-700">
          Whether you want to explore our saree collection, ask about a
          custom order, or simply say hello &mdash; here&apos;s how to reach
          us.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-10 md:mt-16 md:grid-cols-5 md:gap-12">
        <div className="md:col-span-3">
          <div id="map" className="scroll-mt-24 overflow-hidden rounded-3xl border border-cream-200">
            <iframe
              title="Map to Beere Kesava & Brothers Silks"
              src={mapsEmbedUrl()}
              className="h-[320px] w-full md:h-[420px]"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-cream-50 p-5">
            <MapPin size={18} className="mt-0.5 flex-shrink-0 text-gold-700" />
            <div>
              <div className="text-[14px] font-semibold text-burgundy-900">
                Our Store &amp; Registered Office
              </div>
              <p className="mt-1 text-[14px] leading-relaxed text-ink-700">
                {fullAddress()}
              </p>
              <a
                href={mapsLinkUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-burgundy-900 hover:text-burgundy-700"
              >
                Get Directions
                <ArrowRight size={13} />
              </a>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 rounded-2xl border border-cream-200 bg-cream-0 p-5 text-center transition-colors hover:border-burgundy-900/30"
              >
                <MessageCircle size={20} className="text-burgundy-900" />
                <span className="text-[13px] font-semibold text-burgundy-900">WhatsApp</span>
              </a>
            )}
            {tel && (
              <a
                href={tel}
                className="flex flex-col items-center gap-2 rounded-2xl border border-cream-200 bg-cream-0 p-5 text-center transition-colors hover:border-burgundy-900/30"
              >
                <Phone size={20} className="text-burgundy-900" />
                <span className="text-[13px] font-semibold text-burgundy-900">
                  {siteConfig.contact.phone}
                </span>
              </a>
            )}
            {mail && (
              <a
                href={mail}
                className="flex flex-col items-center gap-2 rounded-2xl border border-cream-200 bg-cream-0 p-5 text-center transition-colors hover:border-burgundy-900/30"
              >
                <Mail size={20} className="text-burgundy-900" />
                <span className="text-[13px] font-semibold text-burgundy-900">
                  {siteConfig.contact.email}
                </span>
              </a>
            )}
          </div>

          {!hasAnyDirectContact && (
            <p className="mt-4 text-[13.5px] leading-relaxed text-ink-600">
              Our phone, WhatsApp and email details are being added here
              shortly. In the meantime, please use the directions above to
              visit our store in person.
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          {siteConfig.contact.email ? (
            <div className="rounded-3xl bg-cream-50 p-6 md:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
                Send Us a Message
              </h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-600">
                This opens your email app with your message ready to send.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          ) : (
            <div className="rounded-3xl bg-cream-50 p-6 md:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
                Prefer to Write to Us?
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ink-600">
                Our online enquiry form will be enabled here shortly. For now,
                please visit our store or reach us using the directions
                above.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
