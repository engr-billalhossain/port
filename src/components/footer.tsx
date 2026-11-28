import { ArrowUp } from "lucide-react";
import { navigation, portfolio } from "@/data/portfolio";
import { GithubMark, LinkedinMark } from "@/components/brand-icons";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              className="text-lg font-bold tracking-tight text-foreground"
            >
              {portfolio.brand}
              <span className="text-primary">.</span>
            </a>
            <p className="mt-1 text-xs text-muted-foreground">
              {portfolio.sections.footerTagline}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs text-muted-foreground transition hover:text-foreground"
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
              className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
            >
              <GithubMark className="size-4" />
            </a>
            <a
              href={portfolio.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
            >
              <LinkedinMark className="size-4" />
            </a>
            <a
              href="#home"
              className="ml-2 inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition hover:text-foreground"
            >
              Back to Top
              <span className="flex size-8 items-center justify-center rounded-full border border-border">
                <ArrowUp aria-hidden="true" className="size-3.5" />
              </span>
            </a>
          </div>
        </div>

        <div className="mt-7 border-t border-border pt-5 text-center text-xs text-muted-foreground">
          © {portfolio.copyrightYear} {portfolio.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
