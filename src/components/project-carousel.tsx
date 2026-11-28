"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Globe,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const defaultVisual: { icon: LucideIcon; tint: string; accent: string } = {
  icon: Globe,
  tint: "from-brand/20 via-brand/5 to-transparent",
  accent: "bg-brand",
};

const projectVisuals: Record<
  string,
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
  "smart-care": {
    icon: HeartPulse,
    tint: "from-emerald-500/20 via-emerald-500/5 to-transparent",
    accent: "bg-emerald-500",
  },
};

export function ProjectCarousel({
  project,
  startDelayMs = 0,
  aspectClass = "aspect-[19/10]",
  className,
}: {
  project: Project;
  startDelayMs?: number;
  aspectClass?: string;
  className?: string;
}) {
  const slides = project.images;
  const total = slides.length;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  const visual = projectVisuals[project.id] ?? defaultVisual;
  const Icon = visual.icon;

  useEffect(() => {
    if (total <= 1 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let intervalId: ReturnType<typeof setInterval> | null = null;
    const startTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        setCurrent((prev) => (prev + 1) % total);
      }, 3500);
    }, startDelayMs);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [total, paused, startDelayMs]);

  const goPrev = () => setCurrent((prev) => (prev - 1 + total) % total);
  const goNext = () => setCurrent((prev) => (prev + 1) % total);

  return (
    <div
      className={cn("group/carousel relative overflow-hidden bg-surface-2/40", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={cn("relative w-full overflow-hidden", aspectClass)}>
        <div
          className="flex h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, idx) => (
            <div key={slide.src} className="relative h-full w-full shrink-0">
              {!failed[idx] ? (
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-contain object-center"
                  onError={() =>
                    setFailed((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }))
                  }
                />
              ) : (
                <div
                  role="img"
                  aria-label={slide.alt}
                  className={cn(
                    "relative grid h-full grid-cols-[3.25rem_1fr] bg-linear-to-br",
                    visual.tint,
                  )}
                >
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
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-foreground">
                        {project.name}
                      </span>
                      <span className="rounded-full border border-border bg-surface/80 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {slide.caption}
                      </span>
                    </div>
                    <span className="mt-2 block h-1.5 w-2/3 rounded-full bg-foreground/10" />
                    <div className="mt-3.5 grid grid-cols-3 gap-2">
                      {[0, 1, 2].map((item) => (
                        <div
                          key={item}
                          className="rounded-lg border border-border/80 bg-surface/80 p-2 shadow-sm"
                        >
                          <span
                            className={cn(
                              "block h-8 rounded-md opacity-25",
                              visual.accent,
                            )}
                          />
                          <span className="mt-1.5 block h-1 w-full rounded-full bg-foreground/15" />
                          <span className="mt-1 block h-1 w-2/3 rounded-full bg-foreground/10" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous ${project.name} screenshot`}
              className="absolute top-1/2 left-2 z-10 flex size-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-0 backdrop-blur-md transition duration-200 hover:bg-black/75 focus-visible:opacity-100 group-hover/carousel:opacity-100"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Next ${project.name} screenshot`}
              className="absolute top-1/2 right-2 z-10 flex size-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-0 backdrop-blur-md transition duration-200 hover:bg-black/75 focus-visible:opacity-100 group-hover/carousel:opacity-100"
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>

            <div className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-black/50 px-2.5 py-1.5 backdrop-blur-md">
              {slides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  aria-label={`Show slide ${idx + 1} of ${total}`}
                  aria-pressed={idx === current}
                  className={cn(
                    "rounded-full transition-all duration-300",
                    idx === current
                      ? "h-1.5 w-5 bg-white"
                      : "size-1.5 bg-white/45 hover:bg-white/75",
                  )}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
