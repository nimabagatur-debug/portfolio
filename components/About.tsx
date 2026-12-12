"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { about, careerHighlights, timeline } from "@/content/site";
import { Reveal, SectionHeading, T } from "./ui";
import { Credentials } from "./Credentials";

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Two decades between <span className="text-gradient">photons and packets</span>.
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
            {about.bio.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className={i === 0 ? "text-ink" : ""}>
                  <T>{p}</T>
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="panel p-6 md:p-8">
            <h3 className="eyebrow mb-5">Career highlights</h3>
            <ul className="space-y-3.5">
              {careerHighlights.map((h) => (
                <li key={h} className="flex gap-3 text-[15px] leading-snug">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-lambda" aria-hidden />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Philosophy */}
        <div className="mt-20">
          <Reveal>
            <h3 className="eyebrow mb-6">Engineering philosophy</h3>
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line/70 bg-line/70 md:grid-cols-3">
            {about.philosophy.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className="h-full bg-bg">
                <div className="group h-full p-7 transition-colors hover:bg-surface/70">
                  <span className="font-mono text-xs text-lambda">0{i + 1}</span>
                  <h4 className="mt-3 font-display text-xl font-semibold tracking-tight">{p.title}</h4>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Timeline />
        <Credentials />
      </div>
    </section>
  );
}

function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div className="mt-24">
      <Reveal>
        <h3 className="eyebrow mb-10">Career timeline · since 2005</h3>
      </Reveal>
      <ol ref={ref} className="relative ml-2 md:ml-0">
        {/* track + animated fill (like a light path being lit) */}
        <span className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-line md:left-[9.5rem]" aria-hidden />
        <motion.span
          style={{ scaleY: progress }}
          className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-lambda to-signal shadow-[0_0_12px_rgb(var(--lambda))] md:left-[9.5rem]"
          aria-hidden
        />
        {timeline.map((item, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid gap-1 pb-12 pl-8 last:pb-0 md:grid-cols-[9.5rem_1fr] md:gap-0 md:pl-0"
          >
            <span
              className={`absolute left-0 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 md:left-[9.5rem] ${
                item.current ? "border-lambda bg-lambda shadow-[0_0_14px_rgb(var(--lambda))]" : "border-lambda bg-bg"
              }`}
              aria-hidden
            />
            <p className="font-mono text-sm text-lambda md:pr-8 md:text-right">
              <T>{item.period}</T>
            </p>
            <div className="md:pl-10">
              <h4 className="font-display text-lg font-semibold tracking-tight">
                <T>{item.title}</T>
              </h4>
              {item.org && (
                <p className="mt-0.5 text-sm text-ink/75">
                  <T>{item.org}</T>
                </p>
              )}
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
                <T>{item.text}</T>
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
