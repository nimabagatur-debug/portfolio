"use client";

import { Award, BookOpen, GraduationCap, Languages, Mic2 } from "lucide-react";
import { credentials } from "@/content/site";
import { Reveal, T } from "./ui";

const icons = { award: Award, education: GraduationCap, languages: Languages, training: BookOpen, events: Mic2 };

/** Shown at the end of the About section. */
export function Credentials() {
  return (
    <div id="credentials" className="mt-24 scroll-mt-20">
      <div>
        <Reveal>
          <h3 className="eyebrow mb-8">Certifications, education &amp; languages</h3>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((c, i) => {
            const Icon = icons[c.icon];
            return (
              <Reveal key={c.group} delay={i * 0.06} className="">
                <div className="panel h-full p-6 transition-colors hover:border-lambda/40">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg border border-line text-lambda">
                      <Icon size={18} />
                    </span>
                    <h4 className="font-display text-lg font-semibold tracking-tight">{c.group}</h4>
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
    </div>
  );
}
