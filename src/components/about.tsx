import { CircleCheck, Layers3, Lightbulb, Mail, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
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
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                About me
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-medium text-success">
                <CircleCheck aria-hidden="true" className="size-3.5" />
                Available for work
              </span>
            </div>

          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-7 space-y-5 text-[15.5px] leading-7 text-pretty text-muted-foreground sm:text-base sm:leading-8">
              <p>
                I&apos;m a{" "}
                <strong className="font-semibold text-foreground">
                  Computer Science &amp; Engineering
                </strong>{" "}
                student at{" "}
                <a
                  href="https://www.aiub.edu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground underline decoration-foreground/40 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                >
                  American International University-Bangladesh (AIUB)
                </a>
                , majoring in{" "}
                <strong className="font-semibold text-foreground">Software Engineering</strong>,
                passionate about building reliable web products and owning features from clean
                interfaces to scalable backend systems.
              </p>
              <p>
                My work spans full-stack web development with{" "}
                <strong className="font-semibold text-foreground">
                  Next.js, React, TypeScript &amp; Node.js
                </strong>
                , alongside backend APIs and data design using{" "}
                <strong className="font-semibold text-foreground">
                  Express.js, .NET, PostgreSQL &amp; MongoDB
                </strong>
                . I take pride in writing clean, maintainable code and approaching every problem
                with curiosity and precision.
              </p>
              <p>
                With a strong foundation in{" "}
                <strong className="font-semibold text-foreground">
                  Software Quality Testing
                </strong>{" "}
                and structured problem solving, I think carefully about edge cases, requirements,
                and code reviews from the very first commit.
              </p>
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
