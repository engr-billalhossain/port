"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { portfolio } from "@/data/portfolio";
import { GithubMark, LinkedinMark } from "@/components/brand-icons";
import { contactFormSchema } from "@/lib/contact-schema";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import type { z } from "zod";

type ContactFormValues = z.infer<typeof contactFormSchema>;

const contactCards = [
  {
    label: "GitHub",
    value: "Explore my code",
    href: portfolio.socials.github,
    icon: GithubMark,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "Connect professionally",
    href: portfolio.socials.linkedin,
    icon: LinkedinMark,
    external: true,
  },
] as const;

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
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-border bg-surface p-5 sm:p-7"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
            Name
          </label>
          <input
            id="contact-name"
            autoComplete="name"
            {...register("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="mt-2 h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
            placeholder="Your name"
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-1.5 text-xs text-destructive">
              {errors.name.message}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            {...register("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="mt-2 h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
            placeholder="you@example.com"
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-1.5 text-xs text-destructive">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-subject" className="text-sm font-medium text-foreground">
          Subject
        </label>
        <input
          id="contact-subject"
          {...register("subject")}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          className="mt-2 h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
          placeholder="What would you like to discuss?"
        />
        {errors.subject ? (
          <p id="contact-subject-error" className="mt-1.5 text-xs text-destructive">
            {errors.subject.message}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          {...register("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="mt-2 w-full resize-y rounded-lg border border-border bg-background px-3 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
          placeholder="Share a little context..."
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1.5 text-xs text-destructive">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/85 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? "Sending..." : "Send message"}
        <Send aria-hidden="true" className="size-4" />
      </button>
      <p className="mt-3 text-xs leading-5 text-muted-foreground">
        The form sends your message securely through the configured email
        service. Your email address is used only to reply.
      </p>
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
    <section
      id="contact"
      className="scroll-mt-24 border-t border-border/70 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow={portfolio.sections.contact.eyebrow}
            title={portfolio.sections.contact.title}
            description={portfolio.sections.contact.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Let&apos;s connect
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Choose a channel that works for you. Click the email card to
                copy my address.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 text-left transition hover:border-primary/50"
                  aria-label={`Copy ${portfolio.email} to clipboard`}
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Mail aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-muted-foreground">
                      Email
                    </span>
                    <span className="mt-1 block truncate text-sm font-medium text-foreground">
                      {portfolio.email}
                    </span>
                  </span>
                  {copied ? (
                    <Check aria-hidden="true" className="size-4 text-emerald-400" />
                  ) : (
                    <Copy
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition group-hover:text-foreground"
                    />
                  )}
                </button>

                {contactCards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <a
                      key={card.label}
                      href={card.href}
                      target={card.external ? "_blank" : undefined}
                      rel={card.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition hover:border-primary/50"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon aria-hidden="true" className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-muted-foreground">
                          {card.label}
                        </span>
                        <span className="mt-1 block text-sm font-medium text-foreground">
                          {card.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 text-muted-foreground transition group-hover:text-foreground"
                      />
                    </a>
                  );
                })}

                <div className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4 sm:col-span-2 lg:col-span-1">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <MapPin aria-hidden="true" className="size-4" />
                  </span>
                  <span>
                    <span className="block text-xs text-muted-foreground">
                      Location
                    </span>
                    <span className="mt-1 block text-sm font-medium text-foreground">
                      {portfolio.location}
                    </span>
                  </span>
                </div>
              </div>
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
