"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Calendar, UserRound } from "lucide-react";
import { projectFilters, projects } from "@/content/site";
import { SectionHeading, T, isPlaceholder, Reveal } from "./ui";
import { WebAppsList } from "./WebApps";

const tabs = [
  { id: "engineering", label: "Engineering" },
  { id: "web-apps", label: "Web & Apps" },
] as const;
type Tab = (typeof tabs)[number]["id"];

export function Projects() {
  const tags = projectFilters;
  const [filter, setFilter] = useState<string>("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter));
  const [tab, setTab] = useState<Tab>("engineering");

  // Links to #web-apps open the Web & Apps tab.
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#web-apps") setTab("web-apps");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          title="Work that carries a nation's traffic."
          lead="Engineering work on carrier transmission networks — and the web tools, simulators and apps I build alongside it."
        />

        <div id="web-apps" className="-mt-20 pt-20" aria-hidden />
        <div role="tablist" aria-label="Project type" className="mb-10 inline-flex rounded-full border border-line bg-surface/60 p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`relative isolate rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                tab === t.id ? "text-bg" : "text-muted hover:text-ink"
              }`}
            >
              {tab === t.id && (
                <motion.span layoutId="proj-tab" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              {t.label}
            </button>
          ))}
        </div>

        {tab === "web-apps" ? (
          <WebAppsList />
        ) : (
        <>

        <Reveal>
          <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
            {["All", ...tags].map((t) => {
              const on = t === filter;
              return (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  aria-pressed={on}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-[12px] transition-colors ${
                    on ? "text-bg" : "border border-line text-muted hover:border-lambda/50 hover:text-ink"
                  }`}
                >
                  {on && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-lambda" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                  )}
                  {t}
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ul layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line/70 bg-surface/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-lambda/50 hover:shadow-[0_24px_60px_-30px_rgb(var(--lambda)/0.5)] sm:p-7">
                  {/* corner trace */}
                  <svg className="pointer-events-none absolute right-0 top-0 h-28 w-28 text-line transition-colors group-hover:text-lambda/60" viewBox="0 0 100 100" aria-hidden>
                    <path d="M100 18 H62 L50 30 V100" fill="none" stroke="currentColor" strokeWidth="1" />
                    <circle cx="50" cy="30" r="2.5" fill="currentColor" />
                    <path d="M100 40 H80 L74 46 V100" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                  </svg>

                  <span className="font-mono text-xs text-lambda">P-{String(projects.indexOf(p) + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 max-w-[85%] font-display text-xl font-semibold leading-snug tracking-tight sm:text-[1.35rem]">{p.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.summary}</p>

                  <ul className="mt-5 space-y-2 border-l border-line pl-4">
                    {p.scope.map((s) => (
                      <li key={s} className="text-[14px] leading-snug text-ink/85">
                        <T>{s}</T>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-6 grid gap-2 text-[13px] sm:grid-cols-2">
                    <div className="flex items-start gap-2">
                      <UserRound size={14} className="mt-0.5 shrink-0 text-muted" />
                      <dt className="sr-only">Role</dt>
                      <dd><T>{p.role}</T></dd>
                    </div>
                    <div className="flex items-start gap-2">
                      <Calendar size={14} className="mt-0.5 shrink-0 text-muted" />
                      <dt className="sr-only">Period</dt>
                      <dd><T>{p.period}</T></dd>
                    </div>
                  </dl>
                  <p className={`mt-3 flex items-start gap-2 text-[13px] ${isPlaceholder(p.outcome) ? "" : "text-ink"}`}>
                    <ArrowUpRight size={14} className="mt-0.5 shrink-0 text-lambda" />
                    <T>{p.outcome}</T>
                  </p>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {p.tags.map((t) => (
                      <button
                        key={t}
                        onClick={() => setFilter(t)}
                        className={`chip transition-colors hover:border-lambda/50 hover:text-lambda ${t === filter ? "border-lambda/50 text-lambda" : ""}`}
                        aria-label={`Filter by ${t}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        </>
        )}
      </div>
    </section>
  );
}
