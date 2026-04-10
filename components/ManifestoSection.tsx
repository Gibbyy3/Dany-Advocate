import RevealOnScroll from "./RevealOnScroll";

export default function ManifestoSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <RevealOnScroll>
        <blockquote className="rounded-3xl border border-[var(--border)] bg-surface/80 p-10 text-center md:p-16">
          <p className="font-serif text-4xl leading-tight md:text-6xl">
            “I did not enter law to watch injustice win.
            <br />
            I entered it to challenge it.”
          </p>
          <p className="mt-6 tracking-[0.18em] text-gold uppercase">Dany</p>
        </blockquote>
      </RevealOnScroll>
    </section>
  );
}
