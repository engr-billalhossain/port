import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { GithubMark, LinkedinMark } from "@/components/brand-icons";
import { Reveal } from "@/components/reveal";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
      />
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-14 px-5 py-20 sm:px-6 md:grid-cols-[1.25fr_0.75fr] md:py-24">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-2 text-xs font-medium text-foreground sm:text-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {portfolio.availableFor}
          </div>

          <p className="mt-8 font-mono text-sm text-muted-foreground">
            Hello, I&apos;m {portfolio.name}
          </p>
          <h1
            id="hero-title"
            className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {portfolio.hero.lead}{" "}
            <span className="bg-gradient-to-r from-primary to-violet bg-clip-text text-transparent">
              {portfolio.hero.highlight}
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {portfolio.hero.valueLines[0]} {portfolio.hero.valueLines[1]}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              View Projects
              <ArrowDownRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href={portfolio.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              View Resume
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>

          <div className="mt-9 flex items-center gap-3">
            <span className="mr-1 text-xs text-muted-foreground">Find me on</span>
            <a
              href={portfolio.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
            >
              <GithubMark className="size-4" />
            </a>
            <a
              href={portfolio.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
            >
              <LinkedinMark className="size-4" />
            </a>
            <a
              href={`mailto:${portfolio.email}`}
              aria-label={`Email ${portfolio.email}`}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
            >
              <Mail aria-hidden="true" className="size-4" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mx-auto w-full max-w-sm">
          <div className="relative rounded-[2rem] border border-border bg-surface p-3 shadow-2xl shadow-indigo-950/30">
            <div className="absolute -right-5 -top-5 size-24 rounded-full bg-violet/20 blur-2xl" />
            <div className="relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/5 bg-gradient-to-br from-indigo-500/20 via-surface to-violet/20">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.12)_1px,transparent_0)] bg-[size:24px_24px] opacity-40"
              />
              <div className="relative flex size-36 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-primary/30 to-violet/30 shadow-xl shadow-indigo-950/40">
                {portfolio.profileImage ? (
                  <Image
                    src={portfolio.profileImage}
                    alt={`${portfolio.name} profile`}
                    fill
                    sizes="144px"
                    className="rounded-full object-cover"
                  />
                ) : (
                  <span className="bg-gradient-to-br from-white to-indigo-200 bg-clip-text text-5xl font-semibold tracking-tight text-transparent">
                    BH
                  </span>
                )}
              </div>
              <p className="relative mt-7 text-sm font-medium text-foreground">
                {portfolio.name}
              </p>
              <p className="relative mt-1 text-xs text-muted-foreground">
                {portfolio.profileImage ? portfolio.headline : "Profile photo placeholder"}
              </p>
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-border bg-background/75 px-4 py-3 backdrop-blur">
                <span className="text-xs text-muted-foreground">Based in</span>
                <span className="text-xs font-medium text-foreground">
                  {portfolio.location}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
