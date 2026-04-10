import RevealOnScroll from "./RevealOnScroll";

const milestones = [
  {
    title: "Conviction Before Career",
    text: "Dany's legal path began with a moral refusal to accept injustice as normal.",
  },
  {
    title: "Discipline of Advocacy",
    text: "He sharpened legal reasoning, argument, and strategy through relentless practice.",
  },
  {
    title: "Justice-Oriented Practice",
    text: "His work remains grounded in defending rights, dignity, and due process.",
  },
  {
    title: "Constant Refinement",
    text: "Every case deepens his command of law, courtroom strategy, and ethical advocacy.",
  },
];

export default function JourneySection() {
  return (
    <section id="journey" className="mx-auto w-full max-w-6xl px-6 py-20">
      <RevealOnScroll>
        <h2 className="font-serif text-4xl">Professional Journey</h2>
      </RevealOnScroll>
      <div className="mt-10 border-l border-[var(--border)] pl-6">
        {milestones.map((item, idx) => (
          <RevealOnScroll key={item.title} delay={idx * 80}>
            <article className="relative mb-8 rounded-xl border border-[var(--border)] bg-card p-6">
              <span className="absolute -left-[2.02rem] top-7 h-3 w-3 rounded-full bg-gold" />
              <h3 className="text-xl font-semibold text-gold-soft">{item.title}</h3>
              <p className="mt-2 leading-7 text-muted">{item.text}</p>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
