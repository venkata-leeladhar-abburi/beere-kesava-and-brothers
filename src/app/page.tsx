import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";

const GALLERY_PREVIEW = [
  { src: "/images/saree-closeup.jpg", alt: "Handwoven silk saree with gold zari border" },
  { src: "/images/factory-looms.jpg", alt: "Traditional looms in our Dharmavaram factory" },
  { src: "/images/resham-silk.jpg", alt: "Pure resham silk thread spools" },
  { src: "/images/warp-threads.jpg", alt: "Warp threads being prepared for weaving" },
];

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />

      {/* Story teaser */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="relative order-2 aspect-[4/5] overflow-hidden rounded-3xl md:order-1">
            <Image
              src="/images/showroom.jpg"
              alt="Beere Kesava & Brothers Silks retail showroom"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="order-1 md:order-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-700">
              Our Story
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-tight text-burgundy-900 md:text-4xl">
              A family&apos;s promise, woven since 1999
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.85] text-ink-700">
              Beere Kesava &amp; Brothers began as a small family workshop in
              Dharmavaram and has grown into a name trusted across Andhra
              Pradesh for handwoven silk sarees. We treat sarees as our
              culture &mdash; every piece carries the discipline of our own
              in-house factory and the artistry of a network of 250+ weaver
              families we&apos;ve worked alongside for generations.
            </p>
            <p className="mt-4 text-[15.5px] leading-[1.85] text-ink-700">
              From our retail store to your wardrobe, every saree is chosen
              and finished with the same care we started with, one loom at a
              time.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 text-[14px] font-semibold text-burgundy-900 hover:text-burgundy-700"
            >
              Read our full story
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="bg-cream-50 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-700">
                Craftsmanship
              </span>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-tight text-burgundy-900 md:text-4xl">
                A glimpse of our weave
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-burgundy-900/20 px-5 py-2.5 text-[13px] font-semibold text-burgundy-900 transition-colors hover:bg-burgundy-900 hover:text-cream-0"
            >
              View Full Gallery
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {GALLERY_PREVIEW.map((img) => (
              <div
                key={img.src}
                className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-cream-100"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section
        className="relative overflow-hidden py-20 text-center md:py-24"
        style={{ background: "linear-gradient(135deg,#6E0F2D 0%,#4A061B 100%)" }}
      >
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-cream-0 md:text-4xl">
            Visit our store in Dharmavaram
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-cream-100/80">
            See the weave, feel the silk, and meet the family behind every
            saree. We&apos;d love to welcome you.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream-0 px-7 py-3.5 text-[13.5px] font-semibold text-burgundy-900 transition-transform hover:scale-[1.03]"
          >
            Get Directions &amp; Contact Details
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
