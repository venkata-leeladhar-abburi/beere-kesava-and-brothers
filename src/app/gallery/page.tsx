import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Gallery | Beere Kesava & Brothers",
  description:
    "A look inside Beere Kesava & Brothers — our handwoven silk sarees, raw silk and zari threads, traditional looms, and our Dharmavaram showroom.",
};

const SECTIONS = [
  {
    title: "The Weave",
    description:
      "Every saree carries hand-finished zari borders and motifs, woven thread by thread on our traditional looms.",
    images: [
      { src: "/images/saree-closeup.jpg", alt: "Handwoven silk saree with gold zari border and floral motifs" },
    ],
  },
  {
    title: "Raw Materials",
    description:
      "We start with pure resham silk and fine zari (jari) thread — the foundation of every Beere Kesava & Brothers saree.",
    images: [
      { src: "/images/resham-silk.jpg", alt: "Spools of pure resham silk thread in rich colours" },
      { src: "/images/jari-thread.jpg", alt: "Zari (jari) gold thread used for saree borders and motifs" },
    ],
  },
  {
    title: "Our Looms",
    description:
      "Inside our Dharmavaram factory, warp threads are set and traditional looms run under the same roof, tended by our own weavers.",
    images: [
      { src: "/images/factory-looms.jpg", alt: "Rows of traditional handlooms inside our factory" },
      { src: "/images/warp-threads.jpg", alt: "Warp threads being prepared for weaving" },
    ],
  },
  {
    title: "Our Showroom",
    description:
      "Visit our retail store in Dharmavaram to see, touch, and choose from our full saree collection in person.",
    images: [
      { src: "/images/showroom.jpg", alt: "Beere Kesava & Brothers Silks retail showroom" },
    ],
  },
];

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
      <div className="max-w-2xl">
        <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-700">
          Gallery
        </span>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-tight text-burgundy-900 md:text-4xl">
          A glimpse of our craftsmanship
        </h1>
        <p className="mt-5 text-[15.5px] leading-[1.85] text-ink-700">
          This gallery is a showcase of our work, not an online store &mdash;
          we don&apos;t sell sarees through this website. To see our full
          collection and take one home, visit us in person or reach out to
          our store directly.
        </p>
      </div>

      <div className="mt-14 flex flex-col gap-16 md:mt-20 md:gap-24">
        {SECTIONS.map((section) => (
          <section key={section.title}>
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-burgundy-900">
              {section.title}
            </h2>
            <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-ink-700">
              {section.description}
            </p>
            <div
              className={`mt-6 grid gap-4 md:gap-5 ${
                section.images.length > 1 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
              }`}
            >
              {section.images.map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-cream-100"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-20 rounded-3xl bg-cream-50 p-8 text-center md:p-12">
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-burgundy-900 md:text-3xl">
          Want to see the full collection?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-relaxed text-ink-700">
          Our complete range of sarees is best experienced in person at our
          Dharmavaram store.
        </p>
        <Link
          href="/contact"
          className="mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[13.5px] font-semibold text-cream-0 transition-transform hover:scale-[1.03]"
          style={{ background: "linear-gradient(135deg,#6E0F2D 0%,#4A061B 100%)" }}
        >
          Visit Our Store
          <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
