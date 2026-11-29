import Image from "next/image";
import { ArrowRight, FileText, Mail, MapPin } from "lucide-react";
import { certifications, portfolio, projects, skillGroups } from "@/data/portfolio";
import { GithubMark, LinkedinMark } from "@/components/brand-icons";
import { Reveal } from "@/components/reveal";
import { buttonStyles } from "@/lib/styles";
import { cn } from "@/lib/utils";

/**
 * Per-skill colour palette for the core-stack marquee.
 * Each key uses its official brand colour for text, border, and background tint.
 * Format: { text, border, bg } — Tailwind classes for dark + light.
 */
const coreStackColors: Record<
  (typeof portfolio.coreStack)[number],
  { text: string; border: string; bg: string }
> = {
  "Next.js": {
    text: "text-white dark:text-white",
    border: "border-zinc-700 dark:border-zinc-500/40",
    bg: "bg-zinc-900/10 dark:bg-white/5",
  },
  React: {
    text: "text-sky-600 dark:text-sky-400",
    border: "border-sky-300/50 dark:border-sky-500/35",
    bg: "bg-sky-500/8 dark:bg-sky-400/8",
  },
  TypeScript: {
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-300/50 dark:border-blue-500/35",
    bg: "bg-blue-500/8 dark:bg-blue-400/8",
  },
  "Node.js": {
    text: "text-green-600 dark:text-green-400",
    border: "border-green-300/50 dark:border-green-500/35",
    bg: "bg-green-500/8 dark:bg-green-400/8",
  },
  "Express.js": {
    text: "text-gray-700 dark:text-gray-300",
    border: "border-gray-400/40 dark:border-gray-500/35",
    bg: "bg-gray-500/8 dark:bg-gray-400/6",
  },
  ".NET": {
    text: "text-violet-600 dark:text-violet-400",
    border: "border-violet-300/50 dark:border-violet-500/35",
    bg: "bg-violet-500/8 dark:bg-violet-400/8",
  },
  PostgreSQL: {
    text: "text-indigo-600 dark:text-indigo-400",
    border: "border-indigo-300/50 dark:border-indigo-500/35",
    bg: "bg-indigo-500/8 dark:bg-indigo-400/8",
  },
  MongoDB: {
    text: "text-emerald-600 dark:text-emerald-400",
    border: "border-emerald-300/50 dark:border-emerald-500/35",
    bg: "bg-emerald-500/8 dark:bg-emerald-400/8",
  },
  "Tailwind CSS": {
    text: "text-cyan-600 dark:text-cyan-400",
    border: "border-cyan-300/50 dark:border-cyan-500/35",
    bg: "bg-cyan-500/8 dark:bg-cyan-400/8",
  },
  Stripe: {
    text: "text-purple-600 dark:text-purple-400",
    border: "border-purple-300/50 dark:border-purple-500/35",
    bg: "bg-purple-500/8 dark:bg-purple-400/8",
  },
  BetterAuth: {
    text: "text-orange-600 dark:text-orange-400",
    border: "border-orange-300/50 dark:border-orange-500/35",
    bg: "bg-orange-500/8 dark:bg-orange-400/8",
  },
  JWT: {
    text: "text-rose-600 dark:text-rose-400",
    border: "border-rose-300/50 dark:border-rose-500/35",
    bg: "bg-rose-500/8 dark:bg-rose-400/8",
  },
  Git: {
    text: "text-red-600 dark:text-red-400",
    border: "border-red-300/50 dark:border-red-500/35",
    bg: "bg-red-500/8 dark:bg-red-400/8",
  },
  Vercel: {
    text: "text-zinc-700 dark:text-zinc-200",
    border: "border-zinc-400/40 dark:border-zinc-500/35",
    bg: "bg-zinc-500/8 dark:bg-zinc-300/6",
  },
};

function ProfilePortrait() {
  return (
    <div className="relative mx-auto w-full max-w-[380px] lg:max-w-[430px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-10 bottom-4 -z-10 rounded-full bg-linear-to-b from-brand/22 via-brand-2/12 to-transparent blur-3xl dark:from-brand/24 dark:via-brand-2/14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 bottom-1 -z-10 h-14 rounded-full bg-slate-900/20 blur-2xl dark:bg-black/75"
      />

      <div className="relative aspect-[4/5] w-full select-none [-webkit-mask-image:linear-gradient(to_bottom,#000_82%,transparent_100%)] [mask-image:linear-gradient(to_bottom,#000_82%,transparent_100%)]">
        <Image
          src={portfolio.profileImage ?? "/profile.png"}
          alt={`${portfolio.name} — ${portfolio.headline}`}
          fill
          preload
          sizes="(max-width: 1024px) 380px, 430px"
          className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(15,23,42,0.22)] dark:drop-shadow-[0_18px_36px_rgba(59,130,246,0.16)]"
        />
      </div>
    </div>
  );
}

export function Hero() {
  const totalSkills = skillGroups.reduce((count, group) => count + group.items.length, 0);

  const stats = [
    { value: String(projects.length), label: "Live full-stack projects" },
    { value: `${Math.floor(totalSkills / 5) * 5}+`, label: "Technologies & tools" },
    { value: String(certifications.length), label: "Professional certifications" },
    { value: "2027", label: "BSc CSE graduation" },
  ];

  const socialLinks = [
    { label: "GitHub profile (opens in a new tab)", href: portfolio.socials.github, icon: GithubMark, external: true },
    { label: "LinkedIn profile (opens in a new tab)", href: portfolio.socials.linkedin, icon: LinkedinMark, external: true },
    { label: `Email ${portfolio.email}`, href: `mailto:${portfolio.email}`, icon: Mail, external: false },
  ];

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate -mt-16 overflow-hidden pt-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pt-14 pb-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:pt-24 lg:pb-20">
        <Reveal>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/70 py-1.5 pr-4 pl-2 text-xs font-medium text-foreground shadow-sm backdrop-blur sm:text-sm">
            <span className="relative flex size-5 items-center justify-center rounded-full bg-success/15">
              <span className="absolute inline-flex size-2.5 animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            {portfolio.availableFor}
          </p>

          <p className="mt-8 font-mono text-sm text-muted-foreground">
            Hi, I&apos;m <span className="font-semibold text-foreground">{portfolio.name}</span>
          </p>
          <h1
            id="hero-title"
            className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-balance text-foreground sm:text-5xl lg:text-[3.6rem]"
          >
            {portfolio.hero.lead}{" "}
            <span className="text-gradient">{portfolio.hero.highlight}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-pretty text-muted-foreground sm:text-lg sm:leading-8">
            {portfolio.hero.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className={buttonStyles("primary", "lg", "group")}>
              View my work
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={portfolio.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles("secondary", "lg")}
            >
              <FileText aria-hidden="true" className="size-4" />
              Resume
            </a>
            <a href="#contact" className={buttonStyles("ghost", "lg", "hidden sm:inline-flex")}>
              Get in touch
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="flex items-center gap-2">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-label={link.label}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className={buttonStyles(
                      "secondary",
                      "icon",
                      "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Icon aria-hidden="true" className="size-4" />
                  </a>
                );
              })}
            </div>
            <span aria-hidden="true" className="hidden h-6 w-px bg-border sm:block" />
            <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin aria-hidden="true" className="size-4 text-brand" />
              {portfolio.location}
              <span className="text-muted-foreground/60">· {portfolio.timezone}</span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mx-auto w-full max-w-md lg:max-w-none">
          <ProfilePortrait />
        </Reveal>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-6 sm:px-6">
        <Reveal delay={0.18}>
          <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-surface/70 backdrop-blur lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={[
                  "px-5 py-6 sm:px-7",
                  index % 2 === 1 ? "border-l border-border" : "",
                  index >= 2 ? "border-t border-border lg:border-t-0" : "",
                  index === 2 ? "lg:border-l" : "",
                ].join(" ")}
              >
                <dt className="text-xs text-muted-foreground sm:text-sm">{stat.label}</dt>
                <dd className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-6 pb-16 sm:px-6 lg:pb-20">
        <div className="marquee-group flex items-center gap-6">
          <p className="hidden shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground sm:block">
            Core stack
          </p>
          <div className="edge-fade relative flex-1 overflow-hidden">
            <ul className="animate-marquee flex w-max gap-3" aria-label="Core technology stack">
              {[...portfolio.coreStack, ...portfolio.coreStack].map((tech, index) => {
                const colors = coreStackColors[tech];
                return (
                  <li
                    key={`${tech}-${index}`}
                    aria-hidden={index >= portfolio.coreStack.length ? true : undefined}
                    className={cn(
                      "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                      colors.border,
                      colors.bg,
                      colors.text,
                    )}
                  >
                    {tech}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
