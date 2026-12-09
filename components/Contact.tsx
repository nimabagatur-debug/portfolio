"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Download, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { site } from "@/content/site";
import { Reveal, SectionHeading, T } from "./ui";

const clean = (s: string) => s.replace(/[[\]]/g, "");

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const email = clean(site.email);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("company_website")) return; // honeypot

    if (site.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error();
        form.reset();
        setStatus("sent");
      } catch {
        setStatus("error");
      }
      return;
    }

    // No endpoint configured → open the visitor's email app, pre-filled.
    const subject = `Portfolio enquiry — ${data.get("subject") || "General"}`;
    const body = `${data.get("message")}\n\n— ${data.get("name")}\n${data.get("organization") || ""}\n${data.get("email")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-signal/15 blur-[140px]" />
      <div className="shell">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s talk <span className="text-gradient">networks</span>.
            </>
          }
          lead="Open to conversations on transmission networks — OTN/WDM, PTN, microwave and optical fiber — and international interconnection projects."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="space-y-3">
            <ContactRow icon={Mail} label="Email" href={`mailto:${email}`} value={site.email} />
            <ContactRow icon={Linkedin} label="LinkedIn" href={clean(site.linkedin)} value={site.linkedin.replace(/^https?:\/\/(www\.)?/, "")} external />
            {site.phone && <ContactRow icon={Phone} label="Phone" href={`tel:${site.phone.replace(/\s/g, "")}`} value={site.phone} />}
            <ContactRow icon={MapPin} label="Location" value={site.location} />

            <a
              href={site.cvFile}
              download
              className="group mt-4 flex items-center justify-between rounded-2xl border border-lambda/40 bg-lambda/10 p-5 transition-all hover:bg-lambda/15 hover:shadow-[0_0_40px_-12px_rgb(var(--lambda)/0.7)]"
            >
              <span>
                <span className="block font-display text-lg font-semibold">Download CV</span>
                <span className="font-mono text-xs text-muted">PDF · curriculum vitae</span>
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-lambda text-bg transition-transform group-hover:translate-y-0.5">
                <Download size={18} />
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="panel relative space-y-5 p-6 sm:p-8" noValidate={false}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field name="name" label="Name" required autoComplete="name" />
                <Field name="email" label="Email" type="email" required autoComplete="email" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field name="organization" label="Organization" autoComplete="organization" />
                <Field name="subject" label="Subject" />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full resize-y rounded-xl border border-line bg-bg/70 px-4 py-3 text-[15px] text-ink placeholder:text-muted/60 focus:border-lambda focus:outline-none focus:ring-2 focus:ring-lambda/20"
                  placeholder="How can I help?"
                />
              </div>
              {/* honeypot for bots */}
              <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                >
                  {status === "sending" ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} className="transition-transform group-hover:translate-x-0.5" />}
                  Send message
                </button>
                <AnimatePresence>
                  {status === "sent" && (
                    <motion.p initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 text-sm text-lambda" role="status">
                      <CheckCircle2 size={16} /> {site.formEndpoint ? "Thank you — message sent." : "Opening your email app…"}
                    </motion.p>
                  )}
                  {status === "error" && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-rose-500" role="alert">
                      Something went wrong. Please email directly.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ name, label, type = "text", required, autoComplete }: { name: string; label: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        {label} {required && <span className="text-lambda">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-line bg-bg/70 px-4 py-3 text-[15px] text-ink focus:border-lambda focus:outline-none focus:ring-2 focus:ring-lambda/20"
      />
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line text-lambda transition-colors group-hover:border-lambda/50">
        <Icon size={18} />
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">{label}</span>
        <span className="block truncate text-[15px]">
          <T>{value}</T>
        </span>
      </span>
    </>
  );
  const cls = "group flex items-center gap-4 rounded-2xl border border-line/70 bg-surface/40 p-4 transition-colors";
  return href ? (
    <a href={href} className={`${cls} hover:border-lambda/40`} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
