import { heroContent } from "@/data/siteContent";
import RevealOnScroll from "./RevealOnScroll";

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden px-6 pb-20 pt-24 md:pt-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(211,174,103,0.24),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(142,41,55,0.18),transparent_38%)]" />
      <div className="absolute inset-0 opacity-35 [background:linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.08)_50%,transparent_70%)]" />
      <RevealOnScroll>
        <div className="gradient-border relative mx-auto max-w-6xl rounded-3xl border border-[var(--border)] bg-card p-10 shadow-[var(--shadow)] md:p-16">
          <p className="mb-6 tracking-[0.2em] text-gold uppercase">{heroContent.eyebrow}</p>
          <h1 className="font-serif text-5xl leading-[1.05] font-semibold md:text-7xl">
            {heroContent.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            {heroContent.subheadline}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={heroContent.primaryCta.href}
              className="focus-ring rounded-full bg-gold px-7 py-3 font-medium text-black transition hover:brightness-110"
            >
              {heroContent.primaryCta.label}
            </a>
            <a
              href={heroContent.secondaryCta.href}
              className="focus-ring rounded-full border border-[var(--border)] px-7 py-3 font-medium text-foreground transition hover:border-gold hover:text-gold"
            >
              {heroContent.secondaryCta.label}
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
