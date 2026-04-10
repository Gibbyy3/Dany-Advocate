import { testimonials } from "@/data/siteContent";
import RevealOnScroll from "./RevealOnScroll";

export default function TestimonialsSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <RevealOnScroll>
        <h2 className="font-serif text-4xl">Testimonials</h2>
      </RevealOnScroll>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {testimonials.map((quote, idx) => (
          <RevealOnScroll key={quote} delay={idx * 70}>
            <blockquote className="rounded-2xl border border-[var(--border)] bg-card p-6">
              <p className="leading-7 text-muted">“{quote}”</p>
            </blockquote>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
