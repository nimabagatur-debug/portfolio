"use client";

import { Award, BookOpen, GraduationCap, Mic2, Presentation } from "lucide-react";
import { credentials } from "@/content/site";
import { Reveal, SectionHeading, T } from "./ui";

const icons = [Award, GraduationCap, Presentation, Mic2, BookOpen];

export function Credentials() {
  return (
    <section id="credentials" className="relative py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="05"
          eyebrow="Certifications & training"
          title="Always learning the next layer."
          lead="Certifications, vendor training, workshops and conferences that keep the engineering current."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((c, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={c.group} delay={i * 0.06} className={i === 0 ? "lg:row-span-2" : ""}>
                <div className="panel h-full p-6 transition-colors hover:border-lambda/40">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg border border-line text-lambda">
                      <Icon size={18} />
                    </span>
                    <h3 className="font-display text-lg font-semibold tracking-tight">{c.group}</h3>
                  </div>
                  <ul className="mt-5 divide-y divide-line/70">
                    {c.items.map((it, j) => (
                      <li key={j} className="py-3.5 first:pt-0 last:pb-0">
                        <p className="text-[15px] font-medium leading-snug">
                          <T>{it.name}</T>
                        </p>
                        <p className="mt-1 flex justify-between gap-3 font-mono text-xs text-muted">
                          <span><T>{it.issuer}</T></span>
                          <span><T>{it.year}</T></span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
