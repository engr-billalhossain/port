"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowRight, Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import { portfolio } from "@/data/portfolio";
import { FacebookMark, GithubMark, LinkedinMark } from "@/components/brand-icons";
import { contactFormSchema } from "@/lib/contact-schema";
import { Reveal } from "@/components/reveal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buttonStyles } from "@/lib/styles";
import { cn } from "@/lib/utils";
import type { z } from "zod";

type ContactFormValues = z.infer<typeof contactFormSchema>;

const fieldStyles =
  "mt-2 h-11 rounded-xl border-border bg-background/70 px-3.5 text-sm transition-colors focus-visible:border-brand/60";

const channels = [
  {
    label: "Email",
    href: `mailto:${portfolio.email}`,
    icon: Mail,
    external: false,
  },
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
    label: "Facebook",
    href: portfolio.socials.facebook,
    icon: FacebookMark,
    external: true,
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

function ContactForm({ onSuccess }: { onSuccess?: () => void }) {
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
      onSuccess?.();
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
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-2">
      <div className="grid gap-4 sm:grid-cols-2">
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

      <div className="mt-4">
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

      <div className="mt-4">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          rows={4}
          {...register("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={cn(fieldStyles, "h-auto min-h-28 resize-y py-3")}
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

function MessageDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <button
            type="button"
            className="group inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl border border-border bg-background/70 px-5 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/45 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Send a message
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </button>
        }
      />
      <DialogContent className="max-h-[90svh] max-w-xl overflow-y-auto border border-border bg-surface p-6 text-foreground shadow-2xl shadow-black/40 sm:max-w-xl sm:p-8">
        <DialogHeader>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">
            Direct message
          </p>
          <DialogTitle className="text-2xl font-semibold tracking-tight">
            Let&apos;s start a conversation
          </DialogTitle>
          <DialogDescription className="text-sm leading-6 text-muted-foreground">
            Share details about an internship, role, or project and I&apos;ll get back to you soon.
          </DialogDescription>
        </DialogHeader>

        <ContactForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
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
      className="scroll-mt-20 border-t border-border/60 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/90 p-7 shadow-xl shadow-black/10 backdrop-blur-sm sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-brand/10 via-transparent to-brand-2/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-brand/40 to-transparent"
            />

            <div className="grid items-stretch gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
              <div className="flex flex-col justify-between">
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-medium text-success">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
                      <span className="relative inline-flex size-2 rounded-full bg-success" />
                    </span>
                    {portfolio.availableFor}
                  </p>

                  <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                    Let&apos;s connect<span className="text-brand">.</span>
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-7 text-pretty text-muted-foreground sm:text-[17px] sm:leading-8">
                    I&apos;m always open to discussing software engineering internships,
                    full-stack opportunities, or meaningful product collaborations.
                    Let&apos;s build something impactful together.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={`Copy ${portfolio.email} to clipboard`}
                    className="group/email inline-flex h-12 max-w-full cursor-pointer items-center rounded-xl bg-foreground px-5 text-sm font-semibold text-background shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {copied ? (
                      <span className="inline-flex items-center gap-2">
                        <Check aria-hidden="true" className="size-4 shrink-0 text-success" />
                        <span>Copied!</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center">
                        <span className="grid grid-cols-[1fr] opacity-100 transition-[grid-template-columns,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/email:grid-cols-[0fr] group-hover/email:opacity-0 group-focus-visible/email:grid-cols-[0fr] group-focus-visible/email:opacity-0">
                          <span className="inline-flex items-center gap-2 overflow-hidden whitespace-nowrap">
                            <Mail aria-hidden="true" className="size-4 shrink-0" />
                            <span>Contact</span>
                          </span>
                        </span>
                        <span className="grid grid-cols-[0fr] opacity-0 transition-[grid-template-columns,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/email:grid-cols-[1fr] group-hover/email:opacity-100 group-focus-visible/email:grid-cols-[1fr] group-focus-visible/email:opacity-100">
                          <span className="inline-flex items-center gap-2 overflow-hidden whitespace-nowrap">
                            <Copy aria-hidden="true" className="size-4 shrink-0" />
                            <span>{portfolio.email}</span>
                          </span>
                        </span>
                      </span>
                    )}
                  </button>

                  <MessageDialog />
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border bg-background/80 p-6 backdrop-blur sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    Direct channels
                  </span>
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                    {portfolio.timezone}
                  </span>
                </div>

                <div className="my-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {channels.map((channel) => {
                    const Icon = channel.icon;
                    return (
                      <a
                        key={channel.label}
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={channel.external ? "noopener noreferrer" : undefined}
                        aria-label={
                          channel.external
                            ? `${channel.label} (opens in a new tab)`
                            : channel.label
                        }
                        className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface/90 px-3 py-4 text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/45 hover:bg-surface-2 hover:text-foreground"
                      >
                        <Icon
                          aria-hidden="true"
                          className="size-4 transition-transform duration-200 group-hover:scale-110 group-hover:text-brand"
                        />
                        <span className="text-[11px] font-medium">{channel.label}</span>
                      </a>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="size-3.5 text-brand" />
                    {portfolio.location}
                  </span>
                  <span>{portfolio.quickFacts.workMode}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
