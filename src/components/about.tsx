import { Layers3, Lightbulb, ShieldCheck, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { cardHoverStyles, cardStyles } from "@/lib/styles";
import { cn } from "@/lib/utils";

const highlightIcons = [Layers3, Lightbulb, ShieldCheck];

export function About() {
  const facts = [
    { label: "Based in", value: `${portfolio.location} (${portfolio.timezone})` },
    { label: "Education", value: portfolio.quickFacts.education },
    { label: "Graduation", value: portfolio.quickFacts.graduation.replace("Graduating ", "") },
    { label: "Seeking", value: portfolio.goal },
  ];

  return (
    <section id="about" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <Reveal>
            About me
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mt-7 space-y-5 text-base leading-8 text-pretty text-muted-foreground sm:text-[17px]">
              {portfolio.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 flex gap-4 rounded-2xl border border-brand/20 bg-brand/5 p-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <Sparkles aria-hidden="true" className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">What I&apos;m looking for</p>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {portfolio.about.lookingFor}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-surface px-5 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4 lg:pt-14">
          {portfolio.about.highlights.map((highlight, index) => {
            const Icon = highlightIcons[index] ?? Layers3;

            return (
              <Reveal key={highlight.title} delay={index * 0.08}>
                <article className={cn(cardStyles, cardHoverStyles, "group flex gap-5 p-6")}>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand/15 to-brand-2/15 text-brand ring-1 ring-brand/15 transition-transform duration-300 group-hover:scale-105">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-2">
                      {highlight.label}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold text-foreground">
                      {highlight.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {highlight.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
