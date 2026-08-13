"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  if (!siteConfig.contact.email) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = `Website enquiry from ${name || "a visitor"}`;
    const body = [
      message,
      "",
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label htmlFor="name" className="text-[13px] font-medium text-ink-700">
          Your Name
        </label>
        <input
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-cream-200 bg-cream-0 px-4 py-2.5 text-[14px] text-ink-900 outline-none focus:border-burgundy-700"
        />
      </div>
      <div>
        <label htmlFor="phone" className="text-[13px] font-medium text-ink-700">
          Phone Number
        </label>
        <input
          id="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-cream-200 bg-cream-0 px-4 py-2.5 text-[14px] text-ink-900 outline-none focus:border-burgundy-700"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-[13px] font-medium text-ink-700">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full resize-none rounded-xl border border-cream-200 bg-cream-0 px-4 py-2.5 text-[14px] text-ink-900 outline-none focus:border-burgundy-700"
        />
      </div>
      <button
        type="submit"
        className="mt-1 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold text-cream-0 transition-transform hover:scale-[1.02]"
        style={{ background: "linear-gradient(135deg,#6E0F2D 0%,#4A061B 100%)" }}
      >
        <Send size={14} />
        Send Message
      </button>
    </form>
  );
}
