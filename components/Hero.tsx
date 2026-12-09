"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import { NetworkCanvas } from "./NetworkCanvas";
import { heroHighlights, site, yearsOfExperience } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const years = yearsOfExperience();
  const stats = [
    { value: `${years}+`, label: "Years in telecom" },
    { value: String(site.employerSince), label: "Joined Mobicom" },
    { value: "4", label: "Transmission domains" },
    { value: "2", label: "Vendors worked at" },
  ];

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-16">
      {/* background layers */}
      <div className="absolute inset-0 -z-20 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute inset-0 -z-10 opacity-90">
        <NetworkCanvas />
      </div>
      <div className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-[32rem] w-[32rem] rounded-full bg-signal/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[26rem] w-[26rem] rounded-full bg-lambda/10 blur-[120px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-bg to-transparent" />

      <div className="shell grid items-center gap-14 py-16 lg:grid-cols-[1.25fr_1fr] lg:py-24">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow mb-6 flex items-center gap-3"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lambda opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lambda" />
            </span>
            {site.industry}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease }}
            className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {site.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease }}
            className="mt-4 font-display text-2xl font-medium tracking-tight sm:text-3xl"
          >
            <span className="text-gradient">{site.title}</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease }}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            <span className="text-ink">{site.tagline}</span> {site.intro}
          </motion.p>

          <motion.ul
            initial="hide"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.35 } } }}
            className="mt-8 flex flex-wrap gap-2"
            aria-label="Key expertise"
          >
            {heroHighlights.map((h) => (
              <motion.li
                key={h}
                variants={{ hide: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                className="rounded-full border border-line/80 bg-surface/50 px-3.5 py-1.5 font-mono text-[11.5px] text-ink/85 backdrop-blur"
              >
                {h}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-lambda/60 hover:text-lambda"
            >
              Contact Me
            </a>
            <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin size={14} /> {site.location}
            </span>
          </motion.div>
        </div>

        <TerminalCard years={years} />

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line/70 bg-line/70 md:hidden">
          {stats.map((s) => (
            <div key={s.label} className="bg-bg/90 p-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{s.label}</dt>
              <dd className="mt-1 font-display text-xl font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="absolute inset-x-0 bottom-0 hidden border-t border-line/50 bg-bg/40 backdrop-blur-md md:block">
        <dl className="shell grid grid-cols-4 divide-x divide-line/50">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 + i * 0.08 }}
              className="px-6 py-5 first:pl-0"
            >
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">{s.label}</dt>
              <dd className="mt-1 font-display text-2xl font-semibold tracking-tight">{s.value}</dd>
            </motion.div>
          ))}
        </dl>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-24 right-6 hidden h-11 w-11 place-items-center rounded-full border border-line text-muted transition-colors hover:text-lambda md:grid"
      >
        <ArrowDownRight size={18} />
      </a>
    </section>
  );
}

function TerminalCard({ years }: { years: number }) {
  const rows: [string, string][] = [
    ["Engineer", site.name],
    ["Role", site.title],
    ["Since", `${site.careerStart}  (${years} yrs)`],
    ["Current", site.employer],
    ["Domains", "OTN/WDM · PTN · MW"],
    ["Location", "Ulaanbaatar, MN"],
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay: 0.3, ease }}
      className="panel relative overflow-hidden font-mono text-[12.5px] shadow-[0_30px_80px_-30px_rgb(var(--signal)/0.45)]"
      aria-label="Profile summary"
    >
      <div className="flex items-center gap-2 border-b border-line/70 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="ml-3 text-[11px] text-muted">ub-otn-01 — ssh</span>
      </div>
      <div className="space-y-1.5 p-5 sm:p-6">
        <p>
          <span className="text-lambda">{site.handle}@ub-otn-01</span>
          <span className="text-muted">&gt;</span> show engineer brief
        </p>
        <div className="pt-2" />
        {rows.map(([k, v], i) => (
          <motion.p
            key={k}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 + i * 0.12 }}
            className="grid grid-cols-[6.5rem_1fr] gap-2"
          >
            <span className="text-muted">{k}</span>
            <span className="text-ink">{v}</span>
          </motion.p>
        ))}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 + rows.length * 0.12 }}
          className="grid grid-cols-[6.5rem_1fr] gap-2"
        >
          <span className="text-muted">State</span>
          <span className="flex items-center gap-2 text-lambda">
            <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-lambda" /> UP / forwarding
          </span>
        </motion.p>
        <p className="pt-3">
          <span className="text-lambda">{site.handle}@ub-otn-01</span>
          <span className="text-muted">&gt;</span>
          <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulseDot bg-lambda/80" />
        </p>
      </div>
    </motion.div>
  );
}
