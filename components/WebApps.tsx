"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { webProjects } from "@/content/site";
import { SectionHeading } from "./ui";

const statusTone: Record<string, string> = {
  Live: "border-emerald-500/40 bg-emerald-500/10 text-emerald-500",
  "In development": "border-lambda/40 bg-lambda/10 text-lambda",
  Prototype: "border-signal/40 bg-signal/10 text-signal",
  "Internal tool": "border-line bg-surface text-muted",
};

const domain = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export function WebApps() {
  return (
    <section id="web-apps" className="relative py-24 md:py-32">
      <div className="absolute inset-0 -z-10 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]" />
      <div className="shell">
        <SectionHeading
          index="05"
          eyebrow="Web & app projects"
          title="Things I build outside the network."
          lead="Web pages and applications I have designed and built myself — from engineering tools for my own work to services and games."
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {webProjects.filter((p) => !p.hidden).map((p, i) => (
            <motion.li
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line/70 bg-surface/60 transition-all duration-300 hover:-translate-y-1 hover:border-lambda/50 hover:shadow-[0_24px_60px_-30px_rgb(var(--lambda)/0.5)]">
                {/* browser chrome */}
                <div className="flex items-center gap-2 border-b border-line/70 bg-bg/50 px-4 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-line" />
                  <span className="h-2 w-2 rounded-full bg-line" />
                  <span className="h-2 w-2 rounded-full bg-line" />
                  <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-surface px-2.5 py-1 font-mono text-[10.5px] text-muted">
                    {p.link ? domain(p.link) : "link coming soon"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold leading-snug tracking-tight">{p.name}</h3>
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

                  <div className="mt-auto pt-6">
                    {p.link ? (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
                        aria-label={`Visit ${p.name}`}
                      >
                        Visit site <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-4 py-2.5 text-sm text-muted">
                        <Clock size={14} /> Link coming soon
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
