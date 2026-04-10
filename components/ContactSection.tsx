"use client";

import { contact } from "@/data/siteContent";
import { openWhatsApp } from "@/utils/openWhatsApp";
import RevealOnScroll from "./RevealOnScroll";

export default function ContactSection() {
  const whatsAppMessage =
    "Hi Dany This is Gibby SAI ENGINEER SPEED ONE TERA HERTZ MEMORY ONE ZITABYTE .this is the message";

  return (
    <section id="contact" className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="grid gap-8 md:grid-cols-2">
        <RevealOnScroll>
          <div className="rounded-2xl border border-[var(--border)] bg-card p-8">
            <h2 className="font-serif text-4xl">Contact</h2>
            <p className="mt-6 text-muted">Phone: {contact.phone}</p>
            <p className="mt-2 text-muted">Email: {contact.email}</p>
            <p className="mt-2 text-muted">Office: {contact.office}</p>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={80}>
          <form className="rounded-2xl border border-[var(--border)] bg-surface/75 p-8">
            <label className="mb-2 block text-sm text-muted" htmlFor="name">
              Full Name
            </label>
            <input
              id="name"
              className="focus-ring mb-4 w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3"
              placeholder="Your full name"
            />
            <label className="mb-2 block text-sm text-muted" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className="focus-ring mb-4 w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3"
              placeholder="you@email.com"
            />
            <label className="mb-2 block text-sm text-muted" htmlFor="message">
              Consultation Details
            </label>
            <textarea
              id="message"
              className="focus-ring mb-5 min-h-32 w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3"
              placeholder="Briefly share your situation."
            />
            <button
              type="submit"
              className="focus-ring w-full rounded-full bg-gold px-6 py-3 font-semibold text-black transition hover:brightness-110"
            >
              Send Request
            </button>
            <button
              type="button"
              onClick={() => openWhatsApp(contact.phone, whatsAppMessage)}
              className="focus-ring mt-4 w-full rounded-full border border-emerald-400/70 bg-emerald-500/90 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/30"
            >
              Send Message on WhatsApp
            </button>
          </form>
        </RevealOnScroll>
      </div>
    </section>
  );
}
