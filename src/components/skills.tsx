import { CodeXml, Database, Globe, Server, ShieldCheck, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { portfolio, skillGroups } from "@/data/portfolio";
import type { SkillGroup } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { cardHoverStyles, cardStyles } from "@/lib/styles";
import { cn } from "@/lib/utils";

const groupVisuals: Record<SkillGroup["id"], { icon: LucideIcon; color: string }> = {
  languages: { icon: CodeXml, color: "text-blue-600 dark:text-blue-400" },
  frontend: { icon: Globe, color: "text-cyan-600 dark:text-cyan-400" },
  backend: { icon: Server, color: "text-violet-600 dark:text-violet-400" },
  databases: { icon: Database, color: "text-emerald-600 dark:text-emerald-400" },
  auth: { icon: ShieldCheck, color: "text-orange-600 dark:text-orange-400" },
  tools: { icon: Wrench, color: "text-amber-600 dark:text-amber-400" },
};

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-border/60 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow={portfolio.sections.skills.eyebrow}
            title={portfolio.sections.skills.title}
            description={portfolio.sections.skills.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const visual = groupVisuals[group.id];
            const Icon = visual.icon;

            return (
              <Reveal key={group.id} delay={index * 0.05} className="h-full">
                <article className={cn(cardStyles, cardHoverStyles, "group flex h-full flex-col p-6")}>
                  <div className="flex items-center gap-3.5">
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background/80 transition-transform duration-300 group-hover:scale-105",
                        visual.color,
                      )}
                    >
                      <Icon aria-hidden="true" className="size-[18px]" />
                    </span>
                    <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
                      {group.category}
                    </h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.category} skills`}>
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-border bg-surface-2/80 px-3 py-1.5 text-[13px] font-medium text-foreground/85 transition-colors duration-200 hover:border-brand/40 hover:text-foreground"
                      >
                        {skill}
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
