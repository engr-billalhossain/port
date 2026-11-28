import Image from "next/image";
import { ArrowUpRight, Award, BookOpen, Eye, GraduationCap, MapPin } from "lucide-react";
import { certifications, education, portfolio } from "@/data/portfolio";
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
import { buttonStyles, cardHoverStyles, cardStyles } from "@/lib/styles";
import { cn } from "@/lib/utils";

function CertificatePreview({
  image,
  name,
  organization,
}: {
  image: string;
  name: string;
  organization: string;
}) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <button
            type="button"
            aria-label={`View ${organization} ${name} certificate`}
            className="group/cert relative mt-4 block aspect-[1.42/1] w-full cursor-pointer overflow-hidden rounded-xl border border-border bg-white shadow-sm transition duration-300 hover:border-brand/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Image
              src={image}
              alt={`${name} certificate awarded by ${organization}`}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-contain object-center transition-transform duration-300 group-hover/cert:scale-[1.02]"
            />
            <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md transition-colors group-hover/cert:bg-black/80">
              <Eye aria-hidden="true" className="size-3" />
              View certificate
            </span>
          </button>
        }
      />
      <DialogContent className="max-h-[90svh] max-w-4xl overflow-y-auto border border-border bg-surface p-5 text-foreground shadow-2xl shadow-black/50 sm:max-w-4xl sm:p-7">
        <DialogHeader>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-2">
            {organization} · Verified Proof
          </p>
          <DialogTitle className="text-xl font-semibold tracking-tight sm:text-2xl">
            {name}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Certificate of Recognition awarded to {portfolio.name}.
          </DialogDescription>
        </DialogHeader>

        <div className="relative aspect-[1.42/1] w-full overflow-hidden rounded-xl border border-border bg-white">
          <Image
            src={image}
            alt={`${name} certificate awarded by ${organization}`}
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 860px"
            className="object-contain object-center"
          />
        </div>

        <div className="flex justify-end">
          <a
            href={image}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles("secondary", "sm")}
          >
            Open full image
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-t border-border/60 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <SectionHeading
            title={portfolio.sections.education.title}
            description={portfolio.sections.education.description}
          />
        </Reveal>

        <div className="relative mx-auto mt-14 max-w-5xl">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[1.375rem] w-px bg-linear-to-b from-brand via-brand-2/50 to-transparent md:left-1/2 md:-translate-x-1/2"
          />
          <ol className="space-y-6 md:space-y-8">
            {education.map((item, index) => {
              const isDegree = item.kind === "degree";
              const Icon = isDegree ? GraduationCap : Award;
              const isRight = index % 2 === 0;

              return (
                <li key={item.name}>
                  <Reveal
                    delay={index * 0.07}
                    className="relative flex gap-5 md:grid md:grid-cols-[1fr_auto_1fr] md:items-start md:gap-8"
                  >
                    <span
                      className={cn(
                        "relative z-10 mt-5 flex size-11 shrink-0 items-center justify-center rounded-full border bg-background shadow-lg md:col-start-2 md:row-start-1",
                        isDegree
                          ? "border-brand/40 text-brand shadow-brand/10"
                          : "border-brand-2/40 text-brand-2 shadow-brand-2/10",
                      )}
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <article
                      className={cn(
                        cardStyles,
                        cardHoverStyles,
                        "w-full flex-1 p-5 sm:p-6 md:row-start-1 md:max-w-md",
                        isRight
                          ? "md:col-start-3 md:justify-self-start"
                          : "md:col-start-1 md:justify-self-end",
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                          {item.level}
                        </p>
                        <span className="w-fit shrink-0 rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] text-muted-foreground">
                          {item.period}
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-semibold tracking-tight text-foreground sm:text-lg">
                        {item.name}
                      </h3>
                      <p className={cn("mt-1 text-sm font-medium", isDegree ? "text-brand" : "text-brand-2")}>
                        {item.organization}
                      </p>
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin aria-hidden="true" className="size-3.5 text-muted-foreground/70" />
                        {item.location}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="rounded-md border border-brand/25 bg-brand/10 px-2.5 py-1 font-mono text-xs font-medium text-brand">
                          {item.result}
                        </span>
                        {item.detail ? (
                          <span className="text-xs font-medium text-muted-foreground">
                            {item.detail}
                          </span>
                        ) : null}
                      </div>

                      {item.coursework?.length ? (
                        <div className="mt-4 border-t border-border/70 pt-4">
                          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                            <BookOpen aria-hidden="true" className="size-3 text-brand-2" />
                            Relevant coursework
                          </p>
                          <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Relevant coursework">
                            {item.coursework.map((course) => (
                              <li
                                key={course}
                                className="rounded-md border border-border bg-surface-2/70 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                              >
                                {course}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg border border-brand-2/25 bg-brand-2/10 text-brand-2">
                  <Award aria-hidden="true" className="size-4" />
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  Certifications &amp; Technical Training
                </h3>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {certifications.length} Completed
              </span>
            </div>
          </Reveal>

          <div className="mt-6 grid items-start gap-5 md:grid-cols-2">
            {certifications.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.08} className="h-full">
                <article className={cn(cardStyles, cardHoverStyles, "group flex h-full flex-col p-5 sm:p-6")}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-2/10 text-brand-2 ring-1 ring-brand-2/20 transition-transform duration-300 group-hover:scale-105">
                        <Award aria-hidden="true" className="size-4" />
                      </span>
                      <div>
                        <h4 className="font-semibold tracking-tight text-foreground">{item.name}</h4>
                        <p className="mt-0.5 text-sm font-medium text-brand-2">
                          {item.organization}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-border bg-background/70 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {item.status}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-muted-foreground">{item.detail}</p>

                  {item.certificateImage ? (
                    <CertificatePreview
                      image={item.certificateImage}
                      name={item.name}
                      organization={item.organization}
                    />
                  ) : null}

                  <div className="mt-auto pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                      <ul className="flex flex-wrap gap-1.5" aria-label={`${item.name} topics`}>
                        {item.topics.map((topic) => (
                          <li
                            key={topic}
                            className="rounded-md border border-border bg-surface-2/70 px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                          >
                            {topic}
                          </li>
                        ))}
                      </ul>
                      {item.credentialUrl ? (
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-brand transition-colors hover:underline"
                        >
                          Verify
                          <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
