import { Layers3, Lightbulb, ShieldCheck } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const highlightIcons = [Layers3, Lightbulb, ShieldCheck];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-border/70 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow={portfolio.about.eyebrow}
            title={portfolio.about.title}
          />
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-7 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
            {portfolio.about.summary}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {portfolio.about.highlights.map((highlight, index) => {
            const Icon = highlightIcons[index];

            return (
              <Reveal key={highlight.title} delay={index * 0.08}>
                <article className="h-full rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/40">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </div>
                  <p className="mt-6 font-mono text-xs text-violet">
                    {highlight.label}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {highlight.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {highlight.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
