import { ArrowUpRight, BookOpen, Check, GraduationCap, ShoppingBag } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { portfolio, projects } from "@/data/portfolio";
import type { Project } from "@/data/portfolio";
import { GithubMark } from "@/components/brand-icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { buttonStyles, cardHoverStyles, cardStyles, chipStyles } from "@/lib/styles";
import { cn } from "@/lib/utils";

const projectVisuals: Record<
  Project["id"],
  { icon: LucideIcon; tint: string; accent: string }
> = {
  tuitora: {
    icon: GraduationCap,
    tint: "from-brand/20 via-brand/5 to-transparent",
    accent: "bg-brand",
  },
  bazardor: {
    icon: ShoppingBag,
    tint: "from-brand-2/20 via-brand-2/5 to-transparent",
    accent: "bg-brand-2",
  },
  booknest: {
    icon: BookOpen,
    tint: "from-sky-500/20 via-sky-500/5 to-transparent",
    accent: "bg-sky-500",
  },
};

function hostOf(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

/** A stylised browser-window mock-up of the product. */
function ProjectPreview({ project }: { project: Project }) {
  const visual = projectVisuals[project.id];
  const Icon = visual.icon;

  return (
    <div
      role="img"
      aria-label={`${project.name} stylised product preview`}
      className="relative overflow-hidden rounded-xl border border-border bg-background"
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-surface/80 px-3 py-2">
        <span className="size-2 rounded-full bg-[#ff5f57]/80" />
        <span className="size-2 rounded-full bg-[#febc2e]/80" />
        <span className="size-2 rounded-full bg-[#28c840]/80" />
        <span className="mx-auto truncate rounded-md bg-background/80 px-3 py-0.5 font-mono text-[10px] text-muted-foreground">
          {hostOf(project.demoUrl)}
        </span>
      </div>

      <div className={cn("relative grid h-44 grid-cols-[3.25rem_1fr] bg-linear-to-br", visual.tint)}>
        <div className="flex flex-col items-center gap-2.5 border-r border-border/70 py-3">
          <span
            className={cn(
              "flex size-7 items-center justify-center rounded-lg text-white shadow-md",
              visual.accent,
            )}
          >
            <Icon aria-hidden="true" className="size-3.5" />
          </span>
          <span className="h-1.5 w-6 rounded-full bg-foreground/15" />
          <span className="h-1.5 w-6 rounded-full bg-foreground/10" />
          <span className="h-1.5 w-6 rounded-full bg-foreground/10" />
        </div>
        <div className="p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-foreground">{project.name}</span>
            <span className={cn("h-4 w-12 rounded-full opacity-80", visual.accent)} />
          </div>
          <span className="mt-2 block h-1.5 w-2/3 rounded-full bg-foreground/10" />
          <div className="mt-3.5 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-border/80 bg-surface/80 p-2 shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5"
                style={{ transitionDelay: `${item * 60}ms` }}
              >
                <span className={cn("block h-8 rounded-md opacity-25", visual.accent)} />
                <span className="mt-1.5 block h-1 w-full rounded-full bg-foreground/15" />
                <span className="mt-1 block h-1 w-2/3 rounded-full bg-foreground/10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseStudy({ project }: { project: Project }) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <button
            type="button"
            className={buttonStyles("ghost", "sm", "px-3")}
            aria-label={`Read the ${project.name} case study`}
          >
            Case study
          </button>
        }
      />
      <DialogContent className="max-h-[85svh] max-w-2xl overflow-y-auto border border-border bg-surface p-6 text-foreground shadow-2xl shadow-black/40 sm:max-w-2xl sm:p-8">
        <DialogHeader>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">
            {project.type}
          </p>
          <DialogTitle className="text-2xl font-semibold tracking-tight">
            {project.name}
          </DialogTitle>
          <DialogDescription className="text-sm leading-6 text-muted-foreground">
            {project.description}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2">
          <h4 className="text-sm font-semibold text-foreground">Key features</h4>
          <ul className="mt-3 space-y-2.5">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                <span className="mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                  <Check aria-hidden="true" className="size-2.5" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <Separator />

        <div>
          <h4 className="text-sm font-semibold text-foreground">Architecture</h4>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.architecture}</p>
        </div>

        <Separator />

        <div>
          <h4 className="text-sm font-semibold text-foreground">Tech stack</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <li key={technology} className={chipStyles}>
                {technology}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-2 flex flex-wrap gap-3">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles("primary", "md")}
          >
            Live demo
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles("secondary", "md")}
          >
            <GithubMark className="size-4" />
            Source code
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              index="03"
              eyebrow={portfolio.sections.projects.eyebrow}
              title={portfolio.sections.projects.title}
              description={portfolio.sections.projects.description}
            />
          </Reveal>
          <Reveal delay={0.06}>
            <a
              href={portfolio.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles("secondary", "md", "group")}
            >
              <GithubMark className="size-4" />
              More on GitHub
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.07} className="h-full">
              <article className={cn(cardStyles, cardHoverStyles, "group flex h-full flex-col p-4")}>
                <ProjectPreview project={project} />

                <div className="flex flex-1 flex-col px-2 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                      {project.type}
                    </p>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-success">
                      <span className="size-1.5 rounded-full bg-success" />
                      Live
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.features.slice(0, 2).map((feature) => (
                      <li key={feature} className="flex gap-2.5 text-[13px] leading-5 text-foreground/80">
                        <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-brand-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technology stack">
                    {project.stack.map((technology) => (
                      <li key={technology} className={cn(chipStyles, "px-2 py-0.5 text-[11px]")}>
                        {technology}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                  <div className="flex items-center gap-2 border-t border-border pt-4">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name} live demo in a new tab`}
                      className={buttonStyles("primary", "sm")}
                    >
                      Live demo
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </a>
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.name} source code on GitHub`}
                      className={buttonStyles(
                        "secondary",
                        "icon-sm",
                        "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <GithubMark className="size-4" />
                    </a>
                    <span className="ml-auto">
                      <CaseStudy project={project} />
                    </span>
                  </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
