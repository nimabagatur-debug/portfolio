"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Scissors, ShieldCheck, ShieldAlert, Route } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";

/* An illustrative carrier topology — not a real network. */
type Tier = "core" | "agg" | "acc" | "ext";
type N = { id: string; x: number; y: number; tier: Tier; label: string };

const NODES: N[] = [
  { id: "DC", x: 90, y: 70, tier: "ext", label: "Data centre" },
  { id: "IGW", x: 710, y: 70, tier: "ext", label: "Int'l gateway" },
  { id: "P1", x: 320, y: 80, tier: "core", label: "Core P-1" },
  { id: "P2", x: 480, y: 80, tier: "core", label: "Core P-2" },
  { id: "P3", x: 545, y: 200, tier: "core", label: "Core P-3" },
  { id: "P4", x: 255, y: 200, tier: "core", label: "Core P-4" },
  { id: "A1", x: 120, y: 305, tier: "agg", label: "Agg-1" },
  { id: "A2", x: 320, y: 320, tier: "agg", label: "Agg-2" },
  { id: "A3", x: 480, y: 320, tier: "agg", label: "Agg-3" },
  { id: "A4", x: 680, y: 305, tier: "agg", label: "Agg-4" },
  { id: "S1", x: 50, y: 425, tier: "acc", label: "Site-1" },
  { id: "S2", x: 210, y: 430, tier: "acc", label: "Site-2" },
  { id: "S3", x: 400, y: 435, tier: "acc", label: "Site-3" },
  { id: "S4", x: 590, y: 430, tier: "acc", label: "Site-4" },
  { id: "S5", x: 750, y: 425, tier: "acc", label: "Site-5" },
];

const LINKS: [string, string][] = [
  ["P1", "P2"], ["P2", "P3"], ["P3", "P4"], ["P4", "P1"], ["P1", "P3"],
  ["DC", "P1"], ["DC", "P4"], ["IGW", "P2"], ["IGW", "P3"],
  ["A1", "P4"], ["A2", "P4"], ["A2", "P3"], ["A3", "P3"], ["A3", "P4"], ["A4", "P3"], ["A4", "P2"],
  ["A1", "A2"], ["A2", "A3"], ["A3", "A4"],
  ["S1", "A1"], ["S2", "A1"], ["S2", "A2"], ["S3", "A2"], ["S3", "A3"], ["S4", "A3"], ["S4", "A4"], ["S5", "A4"],
];

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
const key = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`);
const dist = (a: string, b: string) => Math.hypot(byId[a].x - byId[b].x, byId[a].y - byId[b].y);

function shortest(src: string, dst: string, cut: Set<string>): string[] | null {
  const d: Record<string, number> = {};
  const prev: Record<string, string | undefined> = {};
  const q = new Set(NODES.map((n) => n.id));
  NODES.forEach((n) => (d[n.id] = Infinity));
  d[src] = 0;
  while (q.size) {
    let u = "";
    let best = Infinity;
    q.forEach((id) => {
      if (d[id] < best) {
        best = d[id];
        u = id;
      }
    });
    if (!u) break;
    q.delete(u);
    if (u === dst) break;
    LINKS.forEach(([a, b]) => {
      if (cut.has(key(a, b))) return;
      const v = a === u ? b : b === u ? a : null;
      if (!v || !q.has(v)) return;
      const alt = d[u] + dist(u, v);
      if (alt < d[v]) {
        d[v] = alt;
        prev[v] = u;
      }
    });
  }
  if (d[dst] === Infinity) return null;
  const path = [dst];
  while (path[0] !== src) path.unshift(prev[path[0]]!);
  return path;
}

const endpoints = NODES.filter((n) => n.tier === "acc" || n.tier === "ext");

export function Topology() {
  const [src, setSrc] = useState("S3");
  const [dst, setDst] = useState("IGW");
  const [cut, setCut] = useState<Set<string>>(new Set());
  const scroller = useRef<HTMLDivElement>(null);

  // On narrow screens the diagram scrolls sideways — start centred.
  useEffect(() => {
    const el = scroller.current;
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, []);

  const primary = useMemo(() => shortest(src, dst, new Set()), [src, dst]);
  const live = useMemo(() => shortest(src, dst, cut), [src, dst, cut]);
  const pathKeys = useMemo(() => {
    const s = new Set<string>();
    live?.forEach((id, i) => i && s.add(key(live[i - 1], id)));
    return s;
  }, [live]);

  const state: "primary" | "protected" | "down" = !live
    ? "down"
    : primary && live.join() === primary.join()
      ? "primary"
      : "protected";

  const toggle = (k: string) =>
    setCut((c) => {
      const n = new Set(c);
      n.has(k) ? n.delete(k) : n.add(k);
      return n;
    });

  const cutOnPath = () => {
    if (!live || live.length < 2) return;
    const i = 1 + Math.floor(Math.random() * (live.length - 1));
    toggle(key(live[i - 1], live[i]));
  };

  const d = live ? "M " + live.map((id) => `${byId[id].x} ${byId[id].y}`).join(" L ") : "";

  const status = {
    primary: { icon: Route, text: "Primary path", tone: "text-lambda border-lambda/40 bg-lambda/10" },
    protected: { icon: ShieldCheck, text: "Rerouted — protection path active", tone: "text-emerald-500 border-emerald-500/40 bg-emerald-500/10" },
    down: { icon: ShieldAlert, text: "Service down — no diverse path", tone: "text-rose-500 border-rose-500/40 bg-rose-500/10" },
  }[state];
  const StatusIcon = status.icon;

  return (
    <section id="topology" className="relative py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="03"
          eyebrow="Interactive topology"
          title="Cut a fiber. Watch the network heal."
          lead="An illustrative core–aggregation–access network. Pick two endpoints, then tap any link to simulate a fiber cut — traffic reroutes onto the shortest surviving path, the way a well-protected carrier network should."
        />

        <Reveal>
          <div className="panel overflow-hidden">
            {/* controls */}
            <div className="flex flex-wrap items-center gap-3 border-b border-line/70 p-4 sm:p-5">
              <Endpoint label="A-end" value={src} onChange={setSrc} exclude={dst} />
              <span className="font-mono text-muted" aria-hidden>
                ⟶
              </span>
              <Endpoint label="Z-end" value={dst} onChange={setDst} exclude={src} />
              <div className="ml-auto flex flex-wrap gap-2">
                <button
                  onClick={cutOnPath}
                  disabled={!live}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-rose-500/60 hover:text-rose-500 disabled:opacity-40"
                >
                  <Scissors size={15} /> Cut fiber on path
                </button>
                <button
                  onClick={() => setCut(new Set())}
                  disabled={!cut.size}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-lambda/60 hover:text-lambda disabled:opacity-40"
                >
                  <RotateCcw size={15} /> Restore all
                </button>
              </div>
            </div>

            {/* diagram */}
            <div ref={scroller} className="relative overflow-x-auto bg-grid">
              <svg viewBox="0 0 800 480" className="block h-auto w-full min-w-[680px]" role="img" aria-label="Network topology diagram">
                {/* tier labels */}
                {[
                  ["CORE", 140],
                  ["AGGREGATION", 312],
                  ["ACCESS", 455],
                ].map(([t, y]) => (
                  <text key={t} x={790} y={Number(y)} textAnchor="end" className="fill-muted font-mono" fontSize="9" letterSpacing="2" opacity={0.6}>
                    {t}
                  </text>
                ))}

                {LINKS.map(([a, b]) => {
                  const k = key(a, b);
                  const isCut = cut.has(k);
                  const onPath = pathKeys.has(k);
                  const A = byId[a], B = byId[b];
                  const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
                  return (
                    <g
                      key={k}
                      role="button"
                      tabIndex={0}
                      aria-label={`${isCut ? "Restore" : "Cut"} link ${A.label} to ${B.label}`}
                      aria-pressed={isCut}
                      onClick={() => toggle(k)}
                      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle(k))}
                      className="group cursor-pointer outline-none"
                    >
                      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="transparent" strokeWidth={18} />
                      <line
                        x1={A.x}
                        y1={A.y}
                        x2={B.x}
                        y2={B.y}
                        className={
                          isCut
                            ? "stroke-rose-500"
                            : onPath
                              ? "stroke-lambda"
                              : "stroke-line group-hover:stroke-muted group-focus-visible:stroke-lambda"
                        }
                        strokeWidth={onPath ? 3 : 1.5}
                        strokeDasharray={isCut ? "4 6" : undefined}
                        style={{ transition: "stroke 0.3s, stroke-width 0.3s" }}
                      />
                      {onPath && (
                        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} className="stroke-lambda" strokeWidth={10} opacity={0.12} />
                      )}
                      {isCut && (
                        <g transform={`translate(${mx} ${my})`}>
                          <circle r={9} className="fill-bg stroke-rose-500" strokeWidth={1.5} />
                          <path d="M-3.5 -3.5 L3.5 3.5 M3.5 -3.5 L-3.5 3.5" className="stroke-rose-500" strokeWidth={1.8} />
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* packets */}
                {live && live.length > 1 && (
                  <g key={d}>
                    {[0, 1, 2].map((i) => (
                      <circle key={i} r={4} className="fill-lambda" style={{ filter: "drop-shadow(0 0 6px rgb(var(--lambda)))" }}>
                        <animateMotion dur={`${Math.max(1.6, live.length * 0.45)}s`} begin={`${i * 0.55}s`} repeatCount="indefinite" path={d} />
                      </circle>
                    ))}
                  </g>
                )}

                {NODES.map((n) => {
                  const isEnd = n.id === src || n.id === dst;
                  const onPath = live?.includes(n.id);
                  const r = n.tier === "core" ? 13 : n.tier === "ext" ? 12 : n.tier === "agg" ? 10 : 8;
                  return (
                    <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
                      {isEnd && (
                        <circle r={r + 7} className="fill-none stroke-lambda" strokeWidth={1} opacity={0.6}>
                          <animate attributeName="r" values={`${r + 4};${r + 12};${r + 4}`} dur="2.4s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.7;0;0.7" dur="2.4s" repeatCount="indefinite" />
                        </circle>
                      )}
                      {n.tier === "ext" ? (
                        <rect x={-r} y={-r * 0.75} width={r * 2} height={r * 1.5} rx={4}
                          className={`${onPath ? "fill-lambda/20 stroke-lambda" : "fill-surface stroke-muted"}`} strokeWidth={1.5} />
                      ) : (
                        <circle r={r} className={`${onPath ? "fill-lambda/20 stroke-lambda" : "fill-surface stroke-muted"}`} strokeWidth={n.tier === "core" ? 2 : 1.5} />
                      )}
                      {n.tier === "core" && <circle r={4} className={onPath ? "fill-lambda" : "fill-muted"} />}
                      <text
                        y={n.tier === "acc" ? r + 16 : -r - 9}
                        textAnchor="middle"
                        className={`font-mono ${isEnd ? "fill-lambda" : "fill-muted"}`}
                        fontSize="12"
                        style={{ paintOrder: "stroke", stroke: "rgb(var(--bg))", strokeWidth: 4, strokeLinejoin: "round" }}
                      >
                        {n.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* status */}
            <div className="flex flex-col gap-3 border-t border-line/70 p-4 sm:flex-row sm:items-center sm:p-5">
              <AnimatePresence mode="wait">
                <motion.span
                  key={state}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold ${status.tone}`}
                  role="status"
                >
                  <StatusIcon size={15} /> {status.text}
                </motion.span>
              </AnimatePresence>
              <p className="font-mono text-xs leading-relaxed text-muted sm:ml-2">
                {live ? live.map((id) => byId[id].label).join("  →  ") : `${byId[src].label} is isolated from ${byId[dst].label}`}
                <span className="ml-3 text-ink/70">
                  {live ? `${live.length - 1} hops` : ""} {cut.size ? `· ${cut.size} link${cut.size > 1 ? "s" : ""} cut` : ""}
                </span>
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-muted"><span className="sm:hidden">Swipe the diagram sideways to see all of it. </span>Illustrative topology for demonstration only — not a depiction of any operator&apos;s real network.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Endpoint({
  label,
  value,
  onChange,
  exclude,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  exclude: string;
}) {
  return (
    <label className="flex items-center gap-2">
      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-line bg-bg px-3 py-2 text-sm text-ink focus:border-lambda focus:outline-none"
      >
        {endpoints
          .filter((n) => n.id !== exclude)
          .map((n) => (
            <option key={n.id} value={n.id}>
              {n.label}
            </option>
          ))}
      </select>
    </label>
  );
}
