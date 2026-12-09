"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, Cable, MonitorDot, Network, RadioTower, Waves } from "lucide-react";
import { skillGroups } from "@/content/site";
import { Reveal, SectionHeading } from "./ui";

const icons: Record<string, React.ElementType> = {
  ops: Activity,
  nms: MonitorDot,
  ptn: Network,
  mw: RadioTower,
  otn: Waves,
  fiber: Cable,
};

// Displayed like a protocol stack: operations on top, photonic layer at the bottom.
const stackOrder = ["ops", "nms", "ptn", "mw", "otn", "fiber"];

export function Expertise() {
  const groups = stackOrder
    .map((id) => skillGroups.find((g) => g.id === id))
    .filter(Boolean) as typeof skillGroups;
  const [active, setActive] = useState(groups.find((x) => x.id === "otn")?.id ?? groups[0].id);
  const g = groups.find((x) => x.id === active)!;
  const slot = groups.findIndex((x) => x.id === active) + 1;

  return (
    <section id="expertise" className="relative py-24 md:py-32">
      <div className="absolute inset-0 -z-10 bg-grid opacity-70 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="shell">
        <SectionHeading
          index="02"
          eyebrow="Technical expertise"
          title="The full stack — from wavelength to service."
          lead="Skills arranged the way the network is: operations and management on top, packet and radio transport in the middle, and the optical layer and fiber plant underneath. Select a layer to light up its line card."
        />

        <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
          {/* stack selector */}
          <Reveal>
            <div role="tablist" aria-label="Skill layers" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {groups.map((grp, i) => {
                const Icon = icons[grp.id] ?? Network;
                const on = grp.id === active;
                return (
                  <button
                    key={grp.id}
                    role="tab"
                    aria-selected={on}
                    aria-controls="skill-panel"
                    onClick={() => setActive(grp.id)}
                    className={`group relative flex min-w-[14rem] items-center gap-4 rounded-xl border px-4 py-4 text-left transition-all lg:min-w-0 ${
                      on ? "border-lambda/60 bg-surface" : "border-line/70 bg-surface/40 hover:border-line hover:bg-surface/70"
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="stack-glow"
                        className="absolute inset-0 -z-10 rounded-xl shadow-[0_0_40px_-10px_rgb(var(--lambda)/0.6)]"
                      />
                    )}
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg border transition-colors ${
                        on ? "border-lambda/50 bg-lambda/10 text-lambda" : "border-line text-muted"
                      }`}
                    >
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                        {grp.layer}
                      </span>
                      <span className="mt-0.5 block font-display font-semibold tracking-tight">{grp.name}</span>
                    </span>
                    <span className="ml-auto font-mono text-xs text-muted">{grp.skills.length}</span>
                    {i < groups.length - 1 && (
                      <span className="absolute -bottom-2 left-9 hidden h-2 w-px bg-line lg:block" aria-hidden />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* line card */}
          <Reveal delay={0.1}>
            <div id="skill-panel" role="tabpanel" className="panel relative overflow-hidden p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/70 pb-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Slot {slot} · {g.layer}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight">{g.name}</h3>
                </div>
                <span className="flex items-center gap-2 rounded-full border border-lambda/40 bg-lambda/10 px-3 py-1 font-mono text-[11px] text-lambda">
                  <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-lambda" /> {g.skills.length} ports up
                </span>
              </div>
              <p className="mt-5 max-w-xl text-[15px] text-muted">{g.summary}</p>

              <AnimatePresence mode="wait">
                <motion.ul
                  key={g.id}
                  initial="hide"
                  animate="show"
                  exit="hide"
                  variants={{ show: { transition: { staggerChildren: 0.05 } } }}
                  className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4"
                >
                  {g.skills.map((s, i) => (
                    <motion.li
                      key={s}
                      variants={{
                        hide: { opacity: 0, y: 10, scale: 0.97 },
                        show: { opacity: 1, y: 0, scale: 1 },
                      }}
                      className="group relative rounded-lg border border-line/80 bg-bg/60 p-3.5 transition-colors hover:border-lambda/60"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-muted">
                          {g.id.toUpperCase().slice(0, 3)}-{String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-lambda shadow-[0_0_8px_rgb(var(--lambda))]"
                          style={{ animation: `pulseDot ${1.6 + (i % 4) * 0.45}s ease-in-out infinite` }}
                        />
                      </div>
                      {/* SFP-style port */}
                      <div className="my-3 h-5 rounded-[3px] border border-line bg-surface/80 group-hover:border-lambda/50">
                        <div className="mx-auto mt-1 h-2.5 w-3/5 rounded-[2px] bg-line/80 group-hover:bg-lambda/30" />
                      </div>
                      <p className="text-[13.5px] font-semibold leading-tight">{s}</p>
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
