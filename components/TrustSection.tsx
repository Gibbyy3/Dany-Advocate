import RevealOnScroll from "./RevealOnScroll";

const trustPoints = [
  "Fearless representation against intimidation or imbalance of power.",
  "Strategic legal thinking that blends precision, preparation, and timing.",
  "Personal commitment to each client, each fact, and each consequence.",
  "Moral clarity in difficult cases where principle must lead performance.",
  "A courtroom presence built on composure, command, and conviction.",
];

export default function TrustSection() {
  return (
    <section id="trust" className="mx-auto w-full max-w-6xl px-6 py-20">
      <RevealOnScroll>
        <div className="rounded-3xl border border-[var(--border)] bg-card p-8 md:p-12">
          <h2 className="font-serif text-4xl">Why Clients Trust Dany</h2>
          <p className="mt-5 max-w-3xl leading-8 text-muted">
            Dany does not fight to process files. He fights for people. Every strategy is built
            around what justice requires and what the client deserves.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {trustPoints.map((point, idx) => (
              <li key={point} className="rounded-xl border border-[var(--border)] p-4 text-muted">
                <RevealOnScroll delay={idx * 50}>{point}</RevealOnScroll>
              </li>
            ))}
          </ul>
        </div>
      </RevealOnScroll>
    </section>
  );
}
