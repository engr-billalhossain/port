"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonStyles } from "@/lib/styles";
import { navigation } from "@/data/portfolio";

// Keep fallback duration in sync with globals.css.
const FALLBACK_TRANSITION_MS = 180;
const VIEW_TRANSITION_MS = 320;

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { ready: Promise<void> };
};

// Hydrate with the server snapshot, then swap to the real theme icon on the client
// without causing a hydration mismatch or flashing the wrong icon.
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [flashKey, setFlashKey] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isDark = resolvedTheme === "dark";

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      document.documentElement.classList.remove("theme-transition");
    };
  }, []);

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme = isDark ? "light" : "dark";
    setFlashKey((k) => k + 1);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as ViewTransitionDocument;

    if (!prefersReducedMotion && typeof doc.startViewTransition === "function") {
      const rect = buttonRef.current?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : event.clientX;
      const y = rect ? rect.top + rect.height / 2 : event.clientY;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const transition = doc.startViewTransition(() => {
        const root = document.documentElement;
        root.classList.remove("light", "dark");
        root.classList.add(nextTheme);
        root.style.colorScheme = nextTheme;
        flushSync(() => setTheme(nextTheme));
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: VIEW_TRANSITION_MS,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {});
      return;
    }

    if (!prefersReducedMotion) {
      const root = document.documentElement;
      root.classList.add("theme-transition");
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        root.classList.remove("theme-transition");
        timeoutRef.current = null;
      }, FALLBACK_TRANSITION_MS);
    }

    setTheme(nextTheme);
  };

  const label = mounted
    ? `Switch to ${isDark ? "light" : "dark"} theme`
    : "Toggle color theme";

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggleTheme}
      className={buttonStyles(
        "secondary",
        "icon-sm",
        "group relative overflow-hidden text-muted-foreground hover:translate-y-0 hover:text-foreground active:scale-90",
      )}
      aria-label={label}
      title={label}
    >
      {flashKey > 0 && (
        <span
          key={flashKey}
          aria-hidden="true"
          className="theme-toggle-flash pointer-events-none absolute inset-0 rounded-full bg-brand/25"
        />
      )}
      <span aria-hidden="true" className="relative block size-4">
        {mounted ? (
          <>
            <Sun
              className={cn(
                "absolute inset-0 size-4 transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-12",
                isDark
                  ? "translate-y-0 rotate-0 scale-100 opacity-100"
                  : "-translate-y-4 rotate-45 scale-50 opacity-0",
              )}
            />
            <Moon
              className={cn(
                "absolute inset-0 size-4 transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-12",
                isDark
                  ? "translate-y-4 -rotate-45 scale-50 opacity-0"
                  : "translate-y-0 rotate-0 scale-100 opacity-100",
              )}
            />
          </>
        ) : (
          <span className="block size-4" />
        )}
      </span>
    </button>
  );
}

export function Navbar() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  // Header background + reading progress bar.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-border bg-background/80 backdrop-blur-xl"
          : "border-transparent bg-background/0",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-center gap-2.5 px-4 sm:gap-3 sm:px-6">
        <nav
          aria-label="Main navigation"
          className="flex min-w-0 max-w-full items-center gap-1 overflow-x-auto rounded-full border border-border bg-surface/70 p-1 shadow-sm backdrop-blur [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {navigation.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200",
                  isActive
                    ? "bg-brand/12 text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <ThemeToggle />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden"
      >
        <div
          ref={progressRef}
          style={{ transform: "scaleX(0)" }}
          className="h-full origin-left bg-linear-to-r from-brand to-brand-2"
        />
      </div>
    </header>
  );
}
