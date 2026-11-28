import { Award, GraduationCap } from "lucide-react";
import { education, portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-24 border-t border-border/70 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow={portfolio.sections.education.eyebrow}
            title={portfolio.sections.education.title}
            description={portfolio.sections.education.description}
          />
        </Reveal>

        <div className="relative mt-12 max-w-3xl">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-[1.125rem] top-8 w-px bg-gradient-to-b from-primary via-violet/50 to-transparent"
          />
          <ol className="space-y-5">
            {education.map((item, index) => {
              const Icon = item.kind === "degree" ? GraduationCap : Award;

              return (
                <Reveal key={item.name} delay={index * 0.07}>
                  <li className="relative flex gap-5">
                    <span className="relative z-10 mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background text-primary shadow-[0_0_24px_rgba(99,102,241,0.12)]">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <article className="flex-1 rounded-2xl border border-border bg-surface p-5 sm:p-6">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-sm text-primary">
                            {item.organization}
                          </p>
                        </div>
                        <span className="w-fit rounded-full border border-border bg-background px-3 py-1 font-mono text-[11px] text-muted-foreground">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-4 text-sm text-muted-foreground">
                        {item.detail}
                      </p>
                    </article>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
