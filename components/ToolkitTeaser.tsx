"use client";

import { ArrowUpRight, GraduationCap, Waypoints, Wrench } from "lucide-react";
import { lessons, webProjects } from "@/content/site";
import { Reveal } from "./ui";

/** Small card on the home page that leads to the Toolkit page. */
export function ToolkitTeaser() {
  const items = webProjects.filter((p) => p.toolkit && !p.hidden);
  const sims = items.filter((p) => p.toolkit!.category === "Simulators");
  const tools = items.filter((p) => p.toolkit!.category === "Tools");
  const stats = [
    { icon: Waypoints, n: sims.length, label: "Simulators", hash: "simulators" },
    { icon: Wrench, n: tools.length, label: "Tools", hash: "tools" },
    { icon: GraduationCap, n: lessons.length, label: "Lessons", hash: "lessons" },
  ];

  return (
    <section id="toolkit" className="relative pb-8">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-lambda/30 bg-gradient-to-br from-signal/15 via-surface/60 to-lambda/10 p-7 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="eyebrow mb-3">Toolkit</p>
                <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Practice on a network you can&apos;t break.
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
                  WDM, PTN and IP simulators, an alarm handbook and video lessons — built for engineers and running right
                  here on this site.
                </p>
                <a
                  href="/toolkit/"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
                >
                  Explore the Toolkit <ArrowUpRight size={16} />
                </a>
              </div>
              <ul className="grid grid-cols-3 gap-3">
                {stats.map(({ icon: Icon, n, label, hash }) => (
                  <li key={label}>
                    <a
                      href={`/toolkit/#${hash}`}
                      className="flex h-full flex-col items-start rounded-2xl border border-line/70 bg-bg/60 p-4 transition-colors hover:border-lambda/50"
                    >
                      <Icon size={18} className="text-lambda" />
                      <span className="mt-3 font-display text-3xl font-semibold">{n}</span>
                      <span className="text-[13px] text-muted">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
