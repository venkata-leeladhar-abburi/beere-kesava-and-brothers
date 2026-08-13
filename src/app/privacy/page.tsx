import type { Metadata } from "next";
import { siteConfig, fullAddress, mailUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy | Beere Kesava & Brothers",
  description:
    "Privacy Policy for the Beere Kesava & Brothers website, including how we handle contact information and WhatsApp communication.",
};

export default function PrivacyPage() {
  const mail = mailUrl("Privacy Policy enquiry");

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:px-10 md:py-24">
      <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-700">
        Legal
      </span>
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-tight text-burgundy-900 md:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-[13.5px] text-ink-600">Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>

      <div className="prose-legal mt-10 flex flex-col gap-8 text-[15px] leading-[1.85] text-ink-700">
        <section>
          <p>
            This Privacy Policy explains how {siteConfig.brandName} (&quot;we&quot;,
            &quot;us&quot;, &quot;our&quot;), operated by{" "}
            {siteConfig.legalName} (GSTIN: {siteConfig.gstin}), collects,
            uses, and protects information when you visit this website or
            contact us through it, including via WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            1. Information We Collect
          </h2>
          <p className="mt-3">
            This website is a showcase of our business and does not sell
            products online, so we do not collect payment information. We may
            receive information you choose to give us directly, such as:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Your name, phone number, and message, if you contact us through our enquiry form or email.</li>
            <li>Your phone number and any messages you send us, if you contact us via WhatsApp or by phone.</li>
          </ul>
          <p className="mt-3">
            We do not use tracking cookies or third-party advertising
            trackers on this site. This website embeds a Google Maps view to
            show our store location; Google may collect data per its own
            privacy policy when that map loads.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            2. How We Use Your Information
          </h2>
          <p className="mt-3">
            We use the information you provide only to respond to your
            enquiries, share information about our sarees and services, and
            communicate with you about your interactions with our business.
            We do not sell or rent your personal information to third
            parties.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            3. WhatsApp Communication &amp; Consent
          </h2>
          <p className="mt-3">
            If you message us on WhatsApp or click a &quot;Chat on
            WhatsApp&quot; button on this site, you are voluntarily
            initiating contact and consenting to receive replies from us on
            WhatsApp regarding your enquiry. We will only use your WhatsApp
            number to respond to you and, where relevant, to share updates
            you have asked about (such as order or enquiry status). You may
            stop the conversation at any time by simply not responding, or by
            asking us to stop messaging you.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            4. Data Security
          </h2>
          <p className="mt-3">
            We take reasonable steps to protect information shared with us.
            Our contact form does not store your message on a server &mdash;
            it opens your own email application with your message ready to
            send directly to us.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            5. Children&apos;s Privacy
          </h2>
          <p className="mt-3">
            This website is intended for a general audience and is not
            directed at children. We do not knowingly collect information
            from children.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            6. Changes to This Policy
          </h2>
          <p className="mt-3">
            We may update this Privacy Policy from time to time to reflect
            changes to our practices. The &quot;last updated&quot; date above
            indicates when this policy was last revised.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-xl text-burgundy-900">
            7. Contact Us
          </h2>
          <p className="mt-3">
            If you have questions about this Privacy Policy, please contact
            us{mail ? (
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
