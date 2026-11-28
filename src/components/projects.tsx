import {
  ArrowUpRight,
  BookOpen,
  Code2,
  GraduationCap,
  ShoppingBag,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { portfolio, projects } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const projectVisuals: Record<
  (typeof projects)[number]["id"],
  { icon: LucideIcon; gradient: string; label: string }
> = {
  tuitora: {
    icon: GraduationCap,
    gradient: "from-indigo-500/25 via-surface to-violet/20",
    label: "Learn with direction",
  },
  bazardor: {
    icon: ShoppingBag,
    gradient: "from-violet/25 via-surface to-fuchsia-500/15",
    label: "Discover something useful",
  },
  booknest: {
    icon: BookOpen,
    gradient: "from-blue-500/20 via-surface to-primary/20",
    label: "Make room for good stories",
  },
};

function ProjectPreview({
  projectId,
  name,
}: {
  projectId: (typeof projects)[number]["id"];
  name: string;
}) {
  const visual = projectVisuals[projectId];
  const Icon = visual.icon;

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-border bg-gradient-to-br ${visual.gradient} p-4`}
      aria-label={`${name} stylized project preview`}
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 pb-3">
        <span className="size-2 rounded-full bg-rose-400/80" />
        <span className="size-2 rounded-full bg-amber-300/80" />
        <span className="size-2 rounded-full bg-emerald-400/80" />
        <span className="ml-auto font-mono text-[10px] text-muted-foreground">
          {name.toLowerCase()}.app
        </span>
      </div>
      <div className="flex min-h-36 items-center gap-4 py-5">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-background/70 text-primary shadow-lg">
          <Icon aria-hidden="true" className="size-7" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">{name}</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {visual.label}
          </p>
          <div className="mt-3 flex gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-12 rounded-full bg-primary/60" />
            <span className="h-1.5 w-7 rounded-full bg-white/15" />
            <span className="h-1.5 w-9 rounded-full bg-white/10" />
          </div>
        </div>
      </div>
      <div className="absolute -bottom-12 -right-8 size-36 rounded-full bg-violet/10 blur-2xl" />
    </div>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-border/70 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow={portfolio.sections.projects.eyebrow}
            title={portfolio.sections.projects.title}
            description={portfolio.sections.projects.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.07}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-4 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-indigo-950/15">
                <ProjectPreview projectId={project.id} name={project.name} />
                <div className="flex flex-1 flex-col p-2 pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-wide text-violet">
                    {project.type}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">
                    {project.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                    {project.summary}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology stack">
                    {project.stack.slice(0, 4).map((technology) => (
                      <li
                        key={technology}
                        className="rounded-md bg-background px-2 py-1 font-mono text-[10px] text-muted-foreground"
                      >
                        {technology}
                      </li>
                    ))}
                    {project.stack.length > 4 ? (
                      <li className="rounded-md bg-background px-2 py-1 font-mono text-[10px] text-muted-foreground">
                        +{project.stack.length - 4}
                      </li>
                    ) : null}
                  </ul>

                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <Dialog>
                      <DialogTrigger className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-foreground transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                        Details
                        <Code2 aria-hidden="true" className="size-4" />
                      </DialogTrigger>
                      <DialogContent className="max-h-[85svh] max-w-2xl overflow-y-auto border border-border bg-surface p-6 text-foreground sm:p-8">
                        <DialogHeader>
                          <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet">
                            {project.type}
                          </p>
                          <DialogTitle className="text-2xl font-semibold">
                            {project.name}
                          </DialogTitle>
                          <DialogDescription className="text-sm leading-6 text-muted-foreground">
                            {project.description}
                          </DialogDescription>
                        </DialogHeader>

                        <div className="mt-2">
                          <h4 className="text-sm font-semibold text-foreground">
                            Key features
                          </h4>
                          <ul className="mt-3 space-y-2">
                            {project.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex gap-2 text-sm leading-6 text-muted-foreground"
                              >
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-foreground">
                            Architecture
                          </h4>
                          <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            {project.architecture}
                          </p>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-foreground">
                            Tech stack
                          </h4>
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {project.stack.map((technology) => (
                              <li
                                key={technology}
                                className="rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-xs text-muted-foreground"
                              >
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
                            className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/85"
                          >
                            Live demo
                            <ArrowUpRight aria-hidden="true" className="size-4" />
                          </a>
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium text-foreground transition hover:border-primary/50"
                          >
                            Repository
                            <ArrowUpRight aria-hidden="true" className="size-4" />
                          </a>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name} live demo in a new tab`}
                      className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
                    >
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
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
