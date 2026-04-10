import RevealOnScroll from "./RevealOnScroll";

export default function CTASection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <RevealOnScroll>
        <div className="rounded-3xl border border-[var(--border)] bg-[linear-gradient(145deg,rgba(211,174,103,0.14),rgba(142,41,55,0.2))] p-10 text-center md:p-16">
          <h2 className="font-serif text-4xl md:text-5xl">Need someone to stand with you?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted">
            Whether you seek legal clarity, defense, or strong advocacy, Dany is ready to listen
            and act.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="focus-ring rounded-full bg-gold px-7 py-3 font-medium text-black transition hover:brightness-110"
            >
              Schedule Consultation
            </a>
            <a
              href="#contact"
              className="focus-ring rounded-full border border-[var(--border)] px-7 py-3 font-medium text-foreground transition hover:border-gold hover:text-gold"
            >
              Contact Now
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
