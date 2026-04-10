import { practiceAreas } from "@/data/siteContent";
import RevealOnScroll from "./RevealOnScroll";

export default function PracticeAreasSection() {
  return (
    <section id="practice-areas" className="mx-auto w-full max-w-6xl px-6 py-20">
      <RevealOnScroll>
        <h2 className="font-serif text-4xl">Practice Areas</h2>
      </RevealOnScroll>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {practiceAreas.map((area, idx) => (
          <RevealOnScroll key={area.title} delay={idx * 60}>
            <article className="rounded-2xl border border-[var(--border)] bg-surface/65 p-6 shadow-[var(--shadow)]">
              <h3 className="text-xl font-semibold text-gold-soft">{area.title}</h3>
              <p className="mt-3 leading-7 text-muted">{area.text}</p>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
