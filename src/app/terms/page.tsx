import type { Metadata } from "next";
import { siteConfig, fullAddress, mailUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions | Beere Kesava & Brothers",
  description:
    "Terms and Conditions for using the Beere Kesava & Brothers website.",
};

export default function TermsPage() {
  const mail = mailUrl("Terms & Conditions enquiry");

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:px-10 md:py-24">
      <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-700">
        Legal
      </span>
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-tight text-burgundy-900 md:text-4xl">
        Terms &amp; Conditions
      </h1>
      <p className="mt-3 text-[13.5px] text-ink-600">Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>

      <div className="prose-legal mt-10 flex flex-col gap-8 text-[15px] leading-[1.85] text-ink-700">
        <section>
          <p>
            These Terms &amp; Conditions govern your use of this website,
            operated by {siteConfig.legalName} (GSTIN: {siteConfig.gstin}),
            trading as {siteConfig.brandName}. By using this website, you
            agree to these terms.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            1. About This Website
          </h2>
          <p className="mt-3">
            This website is an informational showcase of {siteConfig.brandName}
            &apos;s heritage, craftsmanship, and saree collection. It is{" "}
            <strong className="font-semibold">not an e-commerce store</strong>
            {" "}&mdash; we do not process online orders, payments, or
            deliveries through this website. To purchase a saree, please
            visit our retail store or contact us directly.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            2. Intellectual Property
          </h2>
          <p className="mt-3">
            All text, images, logos, and design elements on this website
            belong to {siteConfig.legalName} unless otherwise noted, and may
            not be copied, reproduced, or used without our prior written
            permission.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            3. Accuracy of Information
          </h2>
          <p className="mt-3">
            We aim to keep information on this website &mdash; including our
            story, images, and contact details &mdash; accurate and up to
            date. Product colours and patterns shown may vary slightly from
            the actual sarees available in-store due to photography and
            display differences.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            4. Third-Party Links &amp; Services
          </h2>
          <p className="mt-3">
            This website may link to third-party services such as Google
            Maps or WhatsApp. We are not responsible for the content,
            policies, or practices of these third-party services, which are
            governed by their own terms and privacy policies.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            5. Limitation of Liability
          </h2>
          <p className="mt-3">
            While we take care to present accurate information, this website
            is provided &quot;as is&quot; without warranties of any kind. We
            are not liable for any indirect or incidental loss arising from
            your use of this website.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            6. Governing Law
          </h2>
          <p className="mt-3">
            These terms are governed by the laws of India, and any disputes
            will be subject to the jurisdiction of the courts in Andhra
            Pradesh.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            7. Changes to These Terms
          </h2>
          <p className="mt-3">
            We may update these Terms &amp; Conditions from time to time. The
            &quot;last updated&quot; date above indicates when they were last
            revised.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            8. Contact Us
          </h2>
          <p className="mt-3">
            For questions about these terms, please contact us
            {mail ? (
              <>
                {" "}
                at{" "}
                <a href={mail} className="font-semibold text-burgundy-900 hover:text-burgundy-700">
                  {siteConfig.contact.email}
                </a>
              </>
            ) : null}{" "}
            or write to us at {fullAddress()}.
          </p>
        </section>
      </div>
    </div>
  );
}
