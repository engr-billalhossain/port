import { Award, GraduationCap } from "lucide-react";
import { education, portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { cardHoverStyles, cardStyles } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-t border-border/60 py-24 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              index="04"
              eyebrow={portfolio.sections.education.eyebrow}
              title={portfolio.sections.education.title}
              description={portfolio.sections.education.description}
            />
          </div>
        </Reveal>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[1.375rem] w-px bg-linear-to-b from-brand via-brand-2/50 to-transparent"
          />
          <ol className="space-y-5">
            {education.map((item, index) => {
              const isDegree = item.kind === "degree";
              const Icon = isDegree ? GraduationCap : Award;

              return (
                <li key={item.name}>
                  <Reveal delay={index * 0.07} className="relative flex gap-5">
                    <span
                      className={cn(
                        "relative z-10 mt-5 flex size-11 shrink-0 items-center justify-center rounded-full border bg-background shadow-lg",
                        isDegree
                          ? "border-brand/40 text-brand shadow-brand/10"
                          : "border-brand-2/40 text-brand-2 shadow-brand-2/10",
                      )}
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <article className={cn(cardStyles, cardHoverStyles, "flex-1 p-5 sm:p-6")}>
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                            {isDegree ? "Degree" : "Certification"}
                          </p>
                          <h3 className="mt-1.5 font-semibold text-foreground">{item.name}</h3>
                          <p className={cn("mt-1 text-sm font-medium", isDegree ? "text-brand" : "text-brand-2")}>
                            {item.organization}
                          </p>
                        </div>
                        <span className="w-fit shrink-0 rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] text-muted-foreground">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-6 text-muted-foreground">{item.detail}</p>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
