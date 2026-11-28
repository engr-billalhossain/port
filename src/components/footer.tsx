import { ArrowUp } from "lucide-react";
import { navigation, portfolio } from "@/data/portfolio";
import { GithubMark, LinkedinMark } from "@/components/brand-icons";
import { buttonStyles } from "@/lib/styles";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a href="#home" className="group inline-flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-linear-to-br from-brand to-brand-2 font-mono text-xs font-bold text-white dark:text-background">
                {portfolio.initials}
              </span>
              <span className="font-semibold tracking-tight text-foreground transition-colors group-hover:text-brand">
                {portfolio.name}
              </span>
            </a>
            <p className="mt-2 text-sm text-muted-foreground">{portfolio.sections.footerTagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={portfolio.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className={buttonStyles("secondary", "icon-sm", "text-muted-foreground hover:text-foreground")}
            >
              <GithubMark className="size-4" />
            </a>
            <a
              href={portfolio.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className={buttonStyles("secondary", "icon-sm", "text-muted-foreground hover:text-foreground")}
            >
              <LinkedinMark className="size-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className={buttonStyles("primary", "icon-sm", "ml-2")}
            >
              <ArrowUp aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {portfolio.copyrightYear} {portfolio.name}. All rights reserved.
          </p>
          <p>Designed &amp; built with Next.js, TypeScript and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
