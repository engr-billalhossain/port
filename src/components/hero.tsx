import Image from "next/image";
import { ArrowRight, FileText, Mail, MapPin } from "lucide-react";
import { education, portfolio, projects, skillGroups } from "@/data/portfolio";
import { GithubMark, LinkedinMark } from "@/components/brand-icons";
import { Reveal } from "@/components/reveal";
import { buttonStyles } from "@/lib/styles";

function ProfilePortrait() {
  return (
    <div className="relative mx-auto w-full max-w-[380px] lg:max-w-[430px]">
      {/* Subtle studio shadow & soft rim glow behind the transparent portrait */}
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
  const certifications = education.filter((item) => item.kind === "certification").length;

  const stats = [
    { value: String(projects.length), label: "Live full-stack projects" },
    { value: `${Math.floor(totalSkills / 5) * 5}+`, label: "Technologies & tools" },
    { value: String(certifications), label: "Professional certifications" },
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
            Hi, I&apos;m <span className="font-semibold text-foreground">{portfolio.name}</span>{" "}
            <span className="text-brand">/</span> {portfolio.role}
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
              {[...portfolio.coreStack, ...portfolio.coreStack].map((tech, index) => (
                <li
                  key={`${tech}-${index}`}
                  aria-hidden={index >= portfolio.coreStack.length ? true : undefined}
                  className="rounded-full border border-border bg-surface/70 px-4 py-1.5 text-sm font-medium text-muted-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
