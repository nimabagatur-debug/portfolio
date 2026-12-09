"use client";

import { motion } from "framer-motion";
import { Fragment } from "react";

/** Renders text, styling any [bracketed placeholder] so it's easy to spot. */
export function T({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[") && p.endsWith("]") ? (
          <span key={i} className="ph" title="Placeholder — edit in content/site.ts">
            {p.slice(1, -1)}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

export const isPlaceholder = (s: string) => /^\[.*\]$/.test(s.trim());

/** Fades content up as it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl md:mb-16">
      <p className="eyebrow mb-4 flex items-center gap-3">
        <span className="text-muted">{index}</span>
        <span className="h-px w-8 bg-lambda/50" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="h-section">{title}</h2>
      {lead && <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{lead}</p>}
    </Reveal>
  );
}
