import type { Metadata } from "next";
import Image from "next/image";
import AboutBrandPanel from "@/components/AboutBrandPanel";
import { siteConfig, fullAddress } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Our Story | Beere Kesava & Brothers",
  description:
    "The story of Beere Kesava & Brothers — a family-run silk saree business in Dharmavaram, Andhra Pradesh, weaving heritage since 1999.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col md:flex-row">
      <AboutBrandPanel />

      <div className="flex-1 bg-cream-25">
        <div className="mx-auto max-w-2xl px-5 py-16 md:px-10 md:py-24">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-700">
            Our Story
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-tight text-burgundy-900 md:text-4xl">
            Sarees are not just what we sell &mdash; they are our culture
          </h1>

          <div className="mt-8 space-y-6 text-[15.5px] leading-[1.9] text-ink-700">
            <p>
              In {siteConfig.since}, in the weaving town of Dharmavaram in
              Andhra Pradesh&apos;s Sri Sathyasai district, our family began
              a small saree business with a simple belief: that a handwoven
              silk saree carries the skill, patience, and identity of the
              people who make it. More than two decades later, that belief
              still guides everything we do.
            </p>

            <p>
              What started as a modest family effort has grown into{" "}
              {siteConfig.brandName}, a name known in Dharmavaram for
              quality and trust. We are still, at heart, a family business
              &mdash; run by the same family, upholding the same values,
              generation after generation.
            </p>

            <div className="relative my-10 aspect-video overflow-hidden rounded-2xl">
              <Image
                src="/images/factory-looms.jpg"
                alt="Traditional handlooms inside the Beere Kesava & Brothers factory"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60vw"
              />
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-2xl text-burgundy-900">
              Our own factory, our own weavers
            </h2>
            <p>
              Unlike many retailers who only resell, we weave. Our in-house
              factory in Dharmavaram runs traditional looms tended by skilled
              artisans, and beyond our own factory floor, we work closely
              with a network of{" "}
              <strong className="font-semibold text-burgundy-900">
                more than 250 weavers
              </strong>{" "}
              across the region &mdash; families whose craft has been passed
              down for generations, just like ours.
            </p>

            <div className="relative my-10 aspect-video overflow-hidden rounded-2xl">
              <Image
                src="/images/saree-closeup.jpg"
                alt="Close-up of a handwoven silk saree with gold zari work"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60vw"
              />
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-2xl text-burgundy-900">
              From our looms to your home
            </h2>
            <p>
              Every saree we make travels from raw silk and zari thread,
              through our weavers&apos; hands, onto our own looms, and
              finally to our retail store &mdash; where customers can see and
              feel the craftsmanship for themselves before it becomes part of
              their story: a wedding, a festival, a quiet family evening.
            </p>
            <p>
              Today, {siteConfig.brandName} stands for what it always has:
              honest craftsmanship, family values, and silk sarees woven with
              genuine care.
            </p>
          </div>

          <div className="mt-14 rounded-2xl border border-gold-500/25 bg-cream-50 p-6">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-burgundy-900">
              A note on our name
            </h3>
            <p className="mt-3 text-[13.5px] leading-relaxed text-ink-700">
              <strong className="font-semibold">
                {siteConfig.brandName}
              </strong>{" "}
              is the retail brand name under which our family has traded for
              years. The business is formally registered under GST as{" "}
              <strong className="font-semibold">{siteConfig.legalName}</strong>{" "}
              (Proprietor: {siteConfig.proprietor}, GSTIN:{" "}
              {siteConfig.gstin}), with its registered office at{" "}
              {fullAddress()}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
