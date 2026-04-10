import RevealOnScroll from "./RevealOnScroll";

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-6 py-20">
      <RevealOnScroll>
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <p className="font-serif text-4xl leading-tight text-gold">About Dany</p>
          <div className="space-y-6 text-lg leading-8 text-muted">
            <p>
              Dany did not enter law for applause, title, or status. He entered because silence in
              the face of injustice was never an option.
            </p>
            <p>
              From the beginning, his conviction has been simple: the law exists to protect the
              vulnerable, restrain abuse of power, and restore dignity where it has been denied.
            </p>
            <p>
              He stands for truth with discipline and stands beside the oppressed with courage.
              Every case receives his full seriousness, strategic mind, and human compassion.
            </p>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
