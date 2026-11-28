import {
  Briefcase,
  CalendarCheck,
  CircleCheck,
  Clock,
  GraduationCap,
  Layers3,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { cardHoverStyles, cardStyles } from "@/lib/styles";
import { cn } from "@/lib/utils";

const highlightStyles = [
  {
    icon: Layers3,
    iconColor: "bg-blue-500/10 text-blue-600 ring-blue-500/20 dark:text-blue-400",
    labelColor: "text-blue-600 dark:text-blue-400",
  },
  {
    icon: Lightbulb,
    iconColor: "bg-violet-500/10 text-violet-600 ring-violet-500/20 dark:text-violet-400",
    labelColor: "text-violet-600 dark:text-violet-400",
  },
  {
    icon: ShieldCheck,
    iconColor: "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400",
    labelColor: "text-emerald-600 dark:text-emerald-400",
  },
] as const;

export function About() {
  const facts = [
    {
      label: "Availability",
      value: portfolio.quickFacts.availability,
      detail: portfolio.quickFacts.workMode,
      icon: CalendarCheck,
      iconClass: "text-success",
      statusDot: true,
    },
    {
      label: "Target Role",
      value: portfolio.quickFacts.targetRole,
      detail: "Web & Software Engineering",
      icon: Briefcase,
      iconClass: "text-brand",
      statusDot: false,
    },
    {
      label: "Academic",
      value: portfolio.quickFacts.education,
      detail: `${portfolio.quickFacts.major} · CGPA ${portfolio.quickFacts.cgpa}`,
      icon: GraduationCap,
      iconClass: "text-brand",
      statusDot: false,
    },
    {
      label: "Graduation",
      value: portfolio.quickFacts.graduation,
      detail: `${portfolio.location} (${portfolio.timezone})`,
      icon: Clock,
      iconClass: "text-brand-2",
      statusDot: false,
    },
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
                  Express.js, PostgreSQL &amp; MongoDB
                </strong>
                . I&apos;m also actively deepening my backend engineering skills in{" "}
                <strong className="font-semibold text-foreground">.NET &amp; C#</strong>,
                learning structured API design, clean architecture, and scalable backend
                patterns. I take pride in writing clean, maintainable code and approaching every
                problem with curiosity and precision.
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
              {facts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="bg-surface px-5 py-4 transition-colors duration-200 hover:bg-surface-2/60"
                  >
                    <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                      <Icon aria-hidden="true" className={cn("size-3.5", fact.iconClass)} />
                      {fact.label}
                    </dt>
                    <dd className="mt-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                      {fact.statusDot ? (
                        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-success" />
                      ) : null}
                      {fact.value}
                    </dd>
                    <dd className="mt-1 text-xs leading-5 text-muted-foreground">
                      {fact.detail}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4 lg:pt-2">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Core engineering strengths
            </p>
          </Reveal>

          {portfolio.about.highlights.map((highlight, index) => {
            const style = highlightStyles[index] ?? highlightStyles[0];
            const Icon = style.icon;

            return (
              <Reveal key={highlight.title} delay={index * 0.08}>
                <article className={cn(cardStyles, cardHoverStyles, "group p-6")}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          "flex size-11 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-105",
                          style.iconColor,
                        )}
                      >
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <div>
                        <p
                          className={cn(
                            "font-mono text-[11px] uppercase tracking-[0.16em]",
                            style.labelColor,
                          )}
                        >
                          {highlight.label}
                        </p>
                        <h3 className="mt-0.5 text-base font-semibold tracking-tight text-foreground sm:text-lg">
                          {highlight.title}
                        </h3>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs text-muted-foreground/50"
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    {highlight.description}
                  </p>

                  <ul
                    className="mt-4 flex flex-wrap gap-1.5 border-t border-border/70 pt-4"
                    aria-label={`${highlight.title} focus areas`}
                  >
                    {highlight.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-border bg-surface-2/80 px-2.5 py-1 font-mono text-[11px] font-medium text-foreground/85"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
