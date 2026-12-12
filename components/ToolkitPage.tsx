"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, GraduationCap, Play, Wrench, Waypoints } from "lucide-react";
import { webProjects, lessons, type WebProject } from "@/content/site";
import { LessonsList } from "./Lessons";

const tabs = [
  { id: "simulators", label: "Simulators", icon: Waypoints },
  { id: "tools", label: "Tools", icon: Wrench },
  { id: "lessons", label: "Lessons", icon: GraduationCap },
] as const;
type Tab = (typeof tabs)[number]["id"];

const path = (p: WebProject) => `/toolkit/${p.toolkit!.slug}/`;

export function ToolkitPage() {
  const [tab, setTab] = useState<Tab>("simulators");

  // #simulators, #tools and #lessons open the matching tab (shareable links).
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.slice(1);
      if (tabs.some((t) => t.id === h)) setTab(h as Tab);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const choose = (t: Tab) => {
    setTab(t);
    try {
      history.replaceState(null, "", `#${t}`);
    } catch {}
  };

  const visible = webProjects.filter((p) => !p.hidden);
  const sims = visible.filter((p) => p.toolkit?.category === "Simulators");
  const simsSoon = visible.filter((p) => !p.toolkit && p.status === "Coming soon" && p.tech.includes("Simulator"));
  const tools = visible.filter((p) => p.toolkit?.category === "Tools");
  const counts: Record<Tab, number> = { simulators: sims.length, tools: tools.length, lessons: lessons.length };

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
          <p className="eyebrow mb-4">Toolkit</p>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Practice, look up, <span className="text-gradient">learn</span>.
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
            Simulators, tools and lessons I built for transmission and network engineers. Everything runs right here in
            the browser — free, nothing to install.
          </p>
        </motion.div>

        <div
          role="tablist"
          aria-label="Toolkit sections"
          className="mt-12 inline-flex max-w-full overflow-x-auto rounded-full border border-line bg-surface/60 p-1"
        >
          {tabs.map((t) => {
            const Icon = t.icon;
            const on = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={on}
                onClick={() => choose(t.id)}
                className={`relative isolate flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2.5 text-[13px] font-semibold transition-colors sm:gap-2 sm:px-5 sm:text-sm ${
                  on ? "text-bg" : "text-muted hover:text-ink"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="toolkit-tab"
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <Icon size={15} /> {t.label}
                <span className={`hidden font-mono text-[11px] sm:inline ${on ? "text-bg/70" : "text-muted"}`}>{counts[t.id]}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10">
          {tab === "simulators" && (
            <>
              <div className="space-y-6">
                {sims.map((p, i) => (
                  <BigCard key={p.id} p={p} i={i} action="Launch simulator" />
                ))}
              </div>
              {simsSoon.length > 0 && (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {simsSoon.map((p) => (
                    <li key={p.id} className="flex items-center gap-3 rounded-2xl border border-dashed border-line px-5 py-4 text-muted">
                      <Clock size={16} className="shrink-0 text-lambda" />
                      <span>
                        <span className="font-semibold text-ink">{p.name}</span> — coming soon
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
          {tab === "tools" && (
            <div className="space-y-6">
              {tools.map((p, i) => (
                <BigCard key={p.id} p={p} i={i} action="Open tool" />
              ))}
            </div>
          )}
          {tab === "lessons" && <LessonsList />}
        </div>

        <p className="mt-12 text-sm text-muted">
          Simulators use invented example networks. See all my projects in{" "}
          <a href="/#web-apps" className="text-lambda hover:underline">
            Web &amp; Apps
          </a>
          , or{" "}
          <a href="/#contact" className="inline-flex items-center gap-1 text-lambda hover:underline">
            get in touch <ArrowUpRight size={13} />
          </a>
        </p>
      </div>
    </section>
  );
}

function BigCard({ p, i, action }: { p: WebProject; i: number; action: string }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="panel group grid overflow-hidden transition-colors hover:border-lambda/50 md:grid-cols-[1fr_1.15fr]"
    >
      <a
        href={path(p)}
        tabIndex={-1}
        aria-hidden
        className="relative block min-h-[220px] overflow-hidden border-b border-line/70 bg-bg/60 md:border-b-0 md:border-r"
      >
        <Art slug={p.toolkit!.slug} />
      </a>
      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-emerald-500">
            {p.status}
          </span>
          {p.tech.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight">{p.name}</h2>
        <p className="mt-0.5 text-sm text-lambda">{p.tagline}</p>
        <p className="mt-4 text-[14.5px] leading-relaxed text-muted">{p.outline}</p>
        <ul className="mt-5 grid gap-1.5 sm:grid-cols-2">
          {p.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-[13.5px] text-ink/85">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-lambda" aria-hidden />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-4 pt-7">
          <a
            href={path(p)}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
          >
            <Play size={15} /> {action}
          </a>
          <span className="font-mono text-xs text-muted">nyambaatar.net{path(p).replace(/\/$/, "")}</span>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Small illustrations so each card shows what the item does ── */

const svgCls = "absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]";

function Art({ slug }: { slug: string }) {
  if (slug === "wdm") return <WdmArt />;
  if (slug === "ptn") return <PtnArt />;
  if (slug === "ip") return <IpArt />;
  if (slug === "alarm-handbook") return <AlarmArt />;
  if (slug === "handwriting") return <HandArt />;
  return <IpArt />;
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 240" className={svgCls} preserveAspectRatio="xMidYMid meet" aria-hidden>
      <rect width="400" height="240" className="fill-bg" />
      {children}
    </svg>
  );
}

function WdmArt() {
  const colors = ["#22e1ff", "#3884ff", "#7c5cff", "#3ddc97", "#ffb547", "#ff6b8a"];
  return (
    <Frame>
      {colors.map((c, i) => (
        <line key={c} x1="40" x2="360" y1={100 + i * 6} y2={100 + i * 6} stroke={c} strokeWidth="2" opacity="0.75">
          <animate attributeName="stroke-dasharray" values="0 400;400 0" dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" />
        </line>
      ))}
      {(
        [
          [40, "OTM"],
          [150, "OLA"],
          [255, "OADM"],
          [360, "OTM"],
        ] as const
      ).map(([x, l]) => (
        <g key={x} transform={`translate(${x} 115)`}>
          <rect x="-22" y="-34" width="44" height="68" rx="8" className="fill-surface stroke-lambda" strokeWidth="1.5" />
          <text y="52" textAnchor="middle" className="fill-muted font-mono" fontSize="11">
            {l}
          </text>
        </g>
      ))}
      <g transform="translate(40 200)">
        {colors.map((c, i) => (
          <rect key={c} x={i * 20} y={-14 - (i % 3) * 3} width="10" height={14 + (i % 3) * 3} fill={c} opacity="0.8" rx="2" />
        ))}
        <text x="130" y="-2" className="fill-muted font-mono" fontSize="10">
          OSNR · power · alarms
        </text>
      </g>
    </Frame>
  );
}

function PtnArt() {
  return (
    <Frame>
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
    </Frame>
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
    <Frame>
      {links.map(([a, b]) => (
        <line key={`${a}${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className="stroke-line" strokeWidth="2" />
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
    </Frame>
  );
}

function AlarmArt() {
  const rows: [string, string, string][] = [
    ["#ff5a6e", "R_LOS", "root cause"],
    ["#3884ff", "OTU_AIS", "downstream"],
    ["#3884ff", "ODU_AIS", "downstream"],
    ["#ffb547", "IN_PWR_LOW", "check fiber"],
    ["#3ddc97", "cleared", "service up"],
  ];
  return (
    <Frame>
      <rect x="40" y="28" width="320" height="184" rx="10" className="fill-surface stroke-line" strokeWidth="1.5" />
      <text x="58" y="52" className="fill-muted font-mono" fontSize="10">
        ALARM CONSOLE · search…
      </text>
      {rows.map(([c, a, d], i) => (
        <g key={a} transform={`translate(58 ${72 + i * 28})`}>
          <rect x="0" y="-12" width="284" height="22" rx="5" fill={c} opacity="0.12" />
          <circle cx="10" cy="-1" r="4" fill={c}>
            {i === 0 && <animate attributeName="opacity" values="1;0.3;1" dur="1.4s" repeatCount="indefinite" />}
          </circle>
          <text x="24" y="3" className="fill-ink font-mono" fontSize="11">
            {a}
          </text>
          <text x="276" y="3" textAnchor="end" className="fill-muted font-mono" fontSize="10">
            {d}
          </text>
        </g>
      ))}
    </Frame>
  );
}

function HandArt() {
  return (
    <Frame>
      <rect x="70" y="24" width="260" height="196" rx="6" fill="#fdfcf7" />
      {[60, 84, 108, 132, 156, 180].map((y) => (
        <line key={y} x1="82" x2="318" y1={y} y2={y} stroke="#b9d3ee" strokeWidth="1" />
      ))}
      <line x1="104" x2="104" y1="24" y2="220" stroke="#f3a5ad" strokeWidth="1" />
      <path
        d="M116 54 c6 -14 14 -14 12 0 c-2 10 6 10 10 0 c4 -12 12 -10 10 2 c-1 8 6 8 10 -2 M170 54 c8 -12 16 -8 10 4 c10 -10 18 -6 12 2 c8 -6 14 -4 10 4 M214 52 c6 -10 16 -10 14 2 c-2 8 8 6 12 -4"
        fill="none"
        stroke="#1f3a8a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="420"
        strokeDashoffset="420"
      >
        <animate attributeName="stroke-dashoffset" values="420;0;0" keyTimes="0;0.7;1" dur="4s" repeatCount="indefinite" />
      </path>
      <text x="116" y="102" fill="#1f3a8a" fontSize="17" fontStyle="italic" fontFamily="cursive">
        Сайн байна уу
      </text>
      <text x="116" y="126" fill="#1f3a8a" fontSize="15" fontStyle="italic" fontFamily="cursive" opacity="0.85">
        Өдөр бүр Үргэлж
      </text>
      <text x="116" y="174" fill="#94a3b8" fontSize="10" fontFamily="monospace">
        PNG · PDF
      </text>
    </Frame>
  );
}
