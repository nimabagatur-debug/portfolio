"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Play } from "lucide-react";
import { simulators, type Simulator } from "@/content/site";

/** Address of a simulator on this site, e.g. /simulators/wdm/ */
export const simPath = (s: Simulator) => `/simulators/${s.slug}/`;

export function SimulatorsPage() {
  const live = simulators.filter((s) => s.status === "Live");
  const soon = simulators.filter((s) => s.status !== "Live");

  return (
    <section className="relative overflow-hidden pb-24 pt-32 md:pb-32 md:pt-40">
      <div className="absolute inset-0 -z-10 bg-grid opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[28rem] w-[28rem] rounded-full bg-signal/15 blur-[120px]" />
      <div className="shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="eyebrow mb-4">Network lab</p>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Practice on a network you <span className="text-gradient">can&apos;t break</span>.
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
            Browser-based simulators I built for training transmission and network engineers. Build a network, add
            services, inject faults and learn to read the alarms — free, nothing to install.
          </p>
        </motion.div>

        <div className="mt-14 space-y-6 md:mt-20">
          {live.map((s, i) => (
            <motion.article
              key={s.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="panel group grid overflow-hidden transition-colors hover:border-lambda/50 md:grid-cols-[1fr_1.15fr]"
            >
              <a
                href={simPath(s)}
                className="relative block min-h-[220px] overflow-hidden border-b border-line/70 bg-bg/60 md:border-b-0 md:border-r"
                aria-label={`Launch ${s.name}`}
                tabIndex={-1}
              >
                <SimArt slug={s.slug} />
              </a>
              <div className="flex flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-emerald-500">
                    {s.status}
                  </span>
                  {s.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight">{s.name}</h2>
                <p className="mt-0.5 text-sm text-lambda">{s.tagline}</p>
                <p className="mt-4 text-[14.5px] leading-relaxed text-muted">{s.summary}</p>
                <ul className="mt-5 grid gap-1.5 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[13.5px] text-ink/85">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-lambda" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-4 pt-7">
                  <a
                    href={simPath(s)}
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
                  >
                    <Play size={15} /> Launch simulator
                  </a>
                  <span className="font-mono text-xs text-muted">nyambaatar.net{simPath(s).replace(/\/$/, "")}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {soon.length > 0 && (
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {soon.map((s) => (
              <li
                key={s.slug}
                className="flex items-center gap-3 rounded-2xl border border-dashed border-line px-5 py-4 text-muted"
              >
                <Clock size={16} className="shrink-0 text-lambda" />
                <span>
                  <span className="font-semibold text-ink">{s.name}</span> — coming soon
                </span>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-10 text-sm text-muted">
          All simulators use invented example networks. Questions or ideas?{" "}
          <a href="/#contact" className="inline-flex items-center gap-1 text-lambda hover:underline">
            Contact me <ArrowUpRight size={13} />
          </a>
        </p>
      </div>
    </section>
  );
}

/* Small illustrations so each card shows what the simulator does. */
function SimArt({ slug }: { slug: string }) {
  if (slug === "wdm") return <WdmArt />;
  if (slug === "ptn") return <PtnArt />;
  return <IpArt />;
}

const svgCls = "absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]";

function WdmArt() {
  const colors = ["#22e1ff", "#3884ff", "#7c5cff", "#3ddc97", "#ffb547", "#ff6b8a"];
  return (
    <svg viewBox="0 0 400 240" className={svgCls} preserveAspectRatio="xMidYMid meet" aria-hidden>
      <rect width="400" height="240" className="fill-bg" />
      {/* OTM - OLA - OADM - OTM chain */}
      {colors.map((c, i) => (
        <line key={c} x1="40" x2="360" y1={100 + i * 6} y2={100 + i * 6} stroke={c} strokeWidth="2" opacity="0.75">
          <animate attributeName="stroke-dasharray" values="0 400;400 0" dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" />
        </line>
      ))}
      {[
        [40, "OTM"],
        [150, "OLA"],
        [255, "OADM"],
        [360, "OTM"],
      ].map(([x, l]) => (
        <g key={`${x}`} transform={`translate(${x} 115)`}>
          <rect x="-22" y="-34" width="44" height="68" rx="8" className="fill-surface stroke-lambda" strokeWidth="1.5" />
          <text y="52" textAnchor="middle" className="fill-muted font-mono" fontSize="11">
            {l}
          </text>
        </g>
      ))}
      {/* spectrum */}
      <g transform="translate(40 200)">
        {colors.map((c, i) => (
          <rect key={c} x={i * 20} y={-14 - (i % 3) * 3} width="10" height={14 + (i % 3) * 3} fill={c} opacity="0.8" rx="2" />
        ))}
        <text x="130" y="-2" className="fill-muted font-mono" fontSize="10">
          OSNR · power · alarms
        </text>
      </g>
    </svg>
  );
}

function PtnArt() {
  return (
    <svg viewBox="0 0 400 240" className={svgCls} preserveAspectRatio="xMidYMid meet" aria-hidden>
      <rect width="400" height="240" className="fill-bg" />
      {/* ring of NEs with working and protection tunnels */}
      <path d="M80 120 Q200 30 320 120" fill="none" stroke="#22e1ff" strokeWidth="3" />
      <path d="M80 120 Q200 210 320 120" fill="none" stroke="#3884ff" strokeWidth="2" strokeDasharray="6 6" />
      <circle r="5" fill="#22e1ff">
        <animateMotion dur="2.6s" repeatCount="indefinite" path="M80 120 Q200 30 320 120" />
      </circle>
      {[
        [80, 120],
        [200, 75],
        [320, 120],
        [200, 165],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x="-18" y="-14" width="36" height="28" rx="6" className="fill-surface stroke-lambda" strokeWidth="1.5" />
          <text y="4" textAnchor="middle" className="fill-ink font-mono" fontSize="10">
            NE{i + 1}
          </text>
        </g>
      ))}
      <text x="200" y="40" textAnchor="middle" className="fill-muted font-mono" fontSize="10">
        working tunnel · PW
      </text>
      <text x="200" y="212" textAnchor="middle" className="fill-muted font-mono" fontSize="10">
        protection · 1:1 APS
      </text>
    </svg>
  );
}

function IpArt() {
  const nodes: [number, number, string][] = [
    [70, 70, "R1"],
    [200, 50, "R2"],
    [330, 80, "R3"],
    [130, 170, "SW"],
    [280, 175, "R4"],
  ];
  const links = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 4],
    [2, 4],
    [3, 4],
  ];
  return (
    <svg viewBox="0 0 400 240" className={svgCls} preserveAspectRatio="xMidYMid meet" aria-hidden>
      <rect width="400" height="240" className="fill-bg" />
      {links.map(([a, b]) => (
        <line
          key={`${a}${b}`}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          className="stroke-line"
          strokeWidth="2"
        />
      ))}
      <circle r="5" fill="#3ddc97">
        <animateMotion dur="3s" repeatCount="indefinite" path="M70 70 L200 50 L280 175 L330 80" />
      </circle>
      {nodes.map(([x, y, l]) => (
        <g key={l} transform={`translate(${x} ${y})`}>
          <circle r="17" className="fill-surface stroke-lambda" strokeWidth="1.5" />
          <text y="4" textAnchor="middle" className="fill-ink font-mono" fontSize="10">
            {l}
          </text>
        </g>
      ))}
      <text x="20" y="222" className="fill-lambda font-mono" fontSize="11">
        R1# ping 10.0.4.1
      </text>
      <text x="200" y="222" className="fill-muted font-mono" fontSize="11">
        !!!!! OSPF cost 10
      </text>
    </svg>
  );
}
