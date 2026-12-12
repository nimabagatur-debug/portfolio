"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Wrench } from "lucide-react";
import { webProjects, type WebProject } from "@/content/site";

const statusTone: Record<string, string> = {
  Live: "border-emerald-500/40 bg-emerald-500/10 text-emerald-500",
  "Internal tool": "border-line bg-surface text-muted",
  "Coming soon": "border-lambda/40 bg-lambda/10 text-lambda",
  "In development": "border-lambda/40 bg-lambda/10 text-lambda",
  Prototype: "border-signal/40 bg-signal/10 text-signal",
};

const isLive = (p: WebProject) => p.status === "Live" || p.status === "Internal tool";
const domain = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
export const toolkitPath = (p: WebProject) => (p.toolkit ? `/toolkit/${p.toolkit.slug}/` : "");

/** All web & app projects, grouped into Live and Coming soon. */
export function WebAppsList() {
  const visible = webProjects.filter((p) => !p.hidden);
  const groups = [
    { title: "Live", items: visible.filter(isLive) },
    { title: "Coming soon", items: visible.filter((p) => !isLive(p)) },
  ].filter((g) => g.items.length);

  return (
    <div className="space-y-14">
      {groups.map((g) => (
        <div key={g.title}>
          <h3 className="mb-6 flex items-center gap-3 font-display text-xl font-semibold tracking-tight">
            {g.title}
            <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[11px] font-normal text-muted">
              {g.items.length}
            </span>
          </h3>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((p, i) => (
              <motion.li
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card p={p} />
              </motion.li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Card({ p }: { p: WebProject }) {
  const tk = toolkitPath(p);
  const href = tk || p.link;
  const shown = tk ? `nyambaatar.net${tk.replace(/\/$/, "")}` : p.link ? domain(p.link) : isLive(p) ? "internal" : "coming soon";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line/70 bg-surface/60 transition-all duration-300 hover:-translate-y-1 hover:border-lambda/50 hover:shadow-[0_24px_60px_-30px_rgb(var(--lambda)/0.5)]">
      <div className="flex items-center gap-2 border-b border-line/70 bg-bg/50 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-surface px-2.5 py-1 font-mono text-[10.5px] text-muted">
          {shown}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h4 className="font-display text-lg font-semibold leading-snug tracking-tight">{p.name}</h4>
            <p className="mt-0.5 text-sm text-lambda">{p.tagline}</p>
          </div>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] ${
              statusTone[p.status] ?? statusTone["Internal tool"]
            }`}
          >
            {p.status}
          </span>
        </div>

        <p className="mt-4 text-[14.5px] leading-relaxed text-muted">{p.outline}</p>

        <ul className="mt-4 space-y-1.5">
          {p.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-[13.5px] text-ink/85">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-lambda" aria-hidden />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {href ? (
            <a
              href={href}
              {...(tk ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
              aria-label={`Open ${p.name}`}
            >
              {tk ? <Wrench size={14} /> : null}
              {tk ? "Open in Toolkit" : "Visit site"} <ArrowUpRight size={15} />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-4 py-2.5 text-sm text-muted">
              <Clock size={14} /> {isLive(p) ? "Internal use only" : "Coming soon"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
