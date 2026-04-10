import { values } from "@/data/siteContent";
import RevealOnScroll from "./RevealOnScroll";

export default function ValuesSection() {
  return (
    <section id="values" className="mx-auto w-full max-w-6xl px-6 py-20">
      <RevealOnScroll>
        <h2 className="font-serif text-4xl">Core Values</h2>
      </RevealOnScroll>
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {values.map((item, idx) => (
          <RevealOnScroll key={item.title} delay={idx * 70}>
            <article className="gradient-border relative h-full rounded-2xl border border-[var(--border)] bg-card p-6">
              <h3 className="font-serif text-2xl text-gold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.line}</p>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
