"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import { portfolio } from "@/data/portfolio";
import { GithubMark, LinkedinMark } from "@/components/brand-icons";
import { contactFormSchema } from "@/lib/contact-schema";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buttonStyles, cardStyles } from "@/lib/styles";
import { cn } from "@/lib/utils";
import type { z } from "zod";

type ContactFormValues = z.infer<typeof contactFormSchema>;

const fieldStyles =
  "mt-2 h-11 rounded-xl border-border bg-background/70 px-3.5 text-sm transition-colors focus-visible:border-brand/60";

const socialCards = [
  {
    label: "LinkedIn",
    value: "Connect professionally",
    href: portfolio.socials.linkedin,
    icon: LinkedinMark,
  },
  {
    label: "GitHub",
    value: "Explore my code",
    href: portfolio.socials.github,
    icon: GithubMark,
  },
] as const;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-destructive">
      {message}
    </p>
  );
}

function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  async function onSubmit(values: ContactFormValues) {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? "Your message could not be sent.");
      }

      toast.success("Message sent. Thanks for getting in touch!");
      reset();
    } catch (error) {
      console.error("Contact form submission failed:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "A network error prevented your message from being sent.",
      );
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={cn(cardStyles, "p-6 sm:p-8")}>
      <h3 className="text-lg font-semibold text-foreground">Send a message</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Tell me about the role or project — I&apos;ll get back to you soon.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            autoComplete="name"
            {...register("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={fieldStyles}
            placeholder="Your name"
          />
          <FieldError id="contact-name-error" message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            {...register("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={fieldStyles}
            placeholder="you@company.com"
          />
          <FieldError id="contact-email-error" message={errors.email?.message} />
        </div>
      </div>

      <div className="mt-5">
        <Label htmlFor="contact-subject">Subject</Label>
        <Input
          id="contact-subject"
          {...register("subject")}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          className={fieldStyles}
          placeholder="Internship opportunity, collaboration…"
        />
        <FieldError id="contact-subject-error" message={errors.subject?.message} />
      </div>

      <div className="mt-5">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          rows={5}
          {...register("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={cn(fieldStyles, "h-auto min-h-32 resize-y py-3")}
          placeholder="Share a little context…"
        />
        <FieldError id="contact-message-error" message={errors.message?.message} />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-muted-foreground">
          Your email is used only to reply to you.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonStyles("primary", "lg", "w-full sm:w-auto")}
        >
          {isSubmitting ? "Sending…" : "Send message"}
          <Send aria-hidden="true" className="size-4" />
        </button>
      </div>
    </form>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      toast.success("Email address copied to clipboard.");
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Could not copy the contact email:", error);
      toast.error("Clipboard access failed. Please copy the email address manually.");
    }
  }

  return (
    <section id="contact" className="relative isolate scroll-mt-20 overflow-hidden py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow={portfolio.sections.contact.eyebrow}
            title={portfolio.sections.contact.title}
            description={portfolio.sections.contact.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-2xl border border-brand/25 bg-linear-to-br from-brand/12 via-surface to-brand-2/10 p-6 sm:p-7">
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                <Mail aria-hidden="true" className="size-5" />
              </span>
              <p className="mt-5 text-sm text-muted-foreground">The fastest way to reach me</p>
              <p className="mt-1 text-base font-semibold break-all text-foreground sm:text-lg">
                {portfolio.email}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <a href={`mailto:${portfolio.email}`} className={buttonStyles("primary", "md")}>
                  Email me
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className={buttonStyles("secondary", "md")}
                  aria-label={`Copy ${portfolio.email} to clipboard`}
                >
                  {copied ? (
                    <Check aria-hidden="true" className="size-4 text-success" />
                  ) : (
                    <Copy aria-hidden="true" className="size-4" />
                  )}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {socialCards.map((card) => {
                const Icon = card.icon;
                return (
                  <a
                    key={card.label}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      cardStyles,
                      "group flex items-center gap-4 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-brand/40",
                    )}
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-foreground">{card.label}</span>
                      <span className="block text-xs text-muted-foreground">{card.value}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    />
                  </a>
                );
              })}
            </div>

            <div className={cn(cardStyles, "flex items-center gap-4 p-4")}>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-2/10 text-brand-2">
                <MapPin aria-hidden="true" className="size-4" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-foreground">{portfolio.location}</span>
                <span className="block text-xs text-muted-foreground">
                  {portfolio.timezone} · Bangladesh Standard Time
                </span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
