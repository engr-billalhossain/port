import { ArrowUp, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { FacebookMark, GithubMark, LinkedinMark } from "@/components/brand-icons";

const pageLinks = [
  { label: "Home", href: "#home", external: false },
  { label: "About", href: "#about", external: false },
  { label: "Projects", href: "#projects", external: false },
  { label: "Resume", href: portfolio.resumeUrl, external: true },
] as const;

const socialLinks = [
  {
    label: "GitHub",
    href: portfolio.socials.github,
    icon: GithubMark,
    external: true,
  },
  {
    label: "LinkedIn",
    href: portfolio.socials.linkedin,
    icon: LinkedinMark,
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${portfolio.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "Facebook",
    href: portfolio.socials.facebook,
    icon: FacebookMark,
    external: true,
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1.1fr_0.9fr]">
          <div>
            <a
              href="#home"
              className="text-base font-semibold tracking-tight text-foreground transition-colors hover:text-brand"
            >
              {portfolio.name}
            </a>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
              Building reliable, modern web applications with clean code and
              thoughtful engineering.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {pageLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href={`mailto:${portfolio.email}`}
                  className="break-all transition-colors hover:text-foreground"
                >
                  {portfolio.email}
                </a>
              </li>
              <li>{portfolio.location}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Social
            </h3>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    aria-label={
                      social.external
                        ? `${social.label} (opens in a new tab)`
                        : social.label
                    }
                    title={social.label}
                    className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-surface/60 text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
                  >
                    <Icon aria-hidden="true" className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {portfolio.copyrightYear} {portfolio.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
