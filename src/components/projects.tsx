"use client";

import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown, ChevronUp, ExternalLink, Server } from "lucide-react";
import { portfolio, projects } from "@/data/portfolio";
import type { Project } from "@/data/portfolio";
import { GithubMark } from "@/components/brand-icons";
import { ProjectCarousel } from "@/components/project-carousel";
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

function CaseStudy({ project }: { project: Project }) {
  return (
    <Dialog>
      <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
        <DialogTrigger
          render={
            <button
              type="button"
              className="cursor-pointer text-left transition-colors hover:text-brand focus-visible:underline focus-visible:outline-none"
              aria-label={`Read the ${project.name} case study`}
            >
              {project.name}
            </button>
          }
        />
      </h3>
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

        <ProjectCarousel
          project={project}
          aspectClass="aspect-[19/10]"
          className="rounded-xl border border-border"
        />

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
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles("primary", "md")}
            >
              Live demo
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles(project.demoUrl ? "secondary" : "primary", "md")}
          >
            <GithubMark className="size-4" />
            {project.serverRepositoryUrl ? "Client repo" : "Source code"}
          </a>
          {project.serverRepositoryUrl ? (
            <a
              href={project.serverRepositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles("secondary", "md")}
            >
              <Server aria-hidden="true" className="size-4" />
              Server repo
            </a>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}

const INITIAL_VISIBLE_PROJECTS = 6;

export function Projects() {
  const [showAll, setShowAll] = useState(false);
  const hasMore = projects.length > INITIAL_VISIBLE_PROJECTS;
  const visibleProjects = showAll
    ? projects
    : projects.slice(0, INITIAL_VISIBLE_PROJECTS);
  const remainingCount = projects.length - INITIAL_VISIBLE_PROJECTS;

  return (
    <section id="projects" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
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
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 0.07} className="h-full">
              <article className={cn(cardStyles, cardHoverStyles, "group flex h-full flex-col overflow-hidden")}>
                <ProjectCarousel
                  project={project}
                  startDelayMs={(index % 3) * 900}
                  className="border-b border-border/60"
                />

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <CaseStudy project={project} />
                    <div className="flex shrink-0 items-center gap-1 pt-0.5 text-muted-foreground">
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={project.serverRepositoryUrl ? "Client repository" : "Source code"}
                        aria-label={
                          project.serverRepositoryUrl
                            ? `View ${project.name} client repository on GitHub`
                            : `View ${project.name} source code on GitHub`
                        }
                        className="inline-flex size-7 items-center justify-center rounded-md transition-colors hover:bg-surface-2 hover:text-foreground"
                      >
                        <GithubMark className="size-4" />
                      </a>
                      {project.serverRepositoryUrl ? (
                        <a
                          href={project.serverRepositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Server repository"
                          aria-label={`View ${project.name} server repository on GitHub`}
                          className="inline-flex size-7 items-center justify-center rounded-md transition-colors hover:bg-surface-2 hover:text-foreground"
                        >
                          <Server aria-hidden="true" className="size-4" />
                        </a>
                      ) : null}
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Live demo"
                          aria-label={`Open ${project.name} live demo in a new tab`}
                          className="inline-flex size-7 items-center justify-center rounded-md transition-colors hover:bg-surface-2 hover:text-foreground"
                        >
                          <ExternalLink aria-hidden="true" className="size-4" />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {project.summary}
                  </p>

                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Technology stack">
                    {project.stack.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-md border border-border bg-surface-2/70 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {hasMore ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className={buttonStyles("secondary", "lg", "group")}
            >
              {showAll ? (
                <>
                  Show less
                  <ChevronUp
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                  />
                </>
              ) : (
                <>
                  See more projects ({remainingCount} more)
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  />
                </>
              )}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
