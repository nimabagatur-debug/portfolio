"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Globe2, Layers, PlayCircle, Presentation } from "lucide-react";
import { lessons, upcomingLessons } from "@/content/site";

const isFile = (src: string) => !/^https?:\/\//.test(src);

/** Video lessons with slides, plus topics in preparation. Shown in the Toolkit. */
export function LessonsList() {
  return (
    <div>
        <div className="space-y-8">
          {lessons.map((l, i) => (
            <motion.article
              key={l.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="panel grid overflow-hidden lg:grid-cols-[1.35fr_1fr]"
            >
              {/* video */}
              <div className="relative flex items-center bg-black">
                {isFile(l.video) ? (
                  <video
                    className="aspect-video w-full"
                    src={l.video}
                    poster={l.poster}
                    controls
                    preload="metadata"
                    playsInline
                  >
                    Your browser cannot play this video.
                  </video>
                ) : (
                  <a
                    href={l.video}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block aspect-video"
                    aria-label={`Watch ${l.title}`}
                  >
                    {l.poster && <img src={l.poster} alt="" className="h-full w-full object-cover" />}
                    <span className="absolute inset-0 grid place-items-center bg-black/30 transition-colors group-hover:bg-black/10">
                      <PlayCircle size={64} className="text-white" />
                    </span>
                  </a>
                )}
              </div>

              {/* details */}
              <div className="flex flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-lambda/40 bg-lambda/10 px-2.5 py-0.5 font-mono text-[10.5px] text-lambda">
                    {l.series}
                  </span>
                  <span className="chip">{l.topic}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight">{l.title}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{l.summary}</p>

                <ul className="mt-5 grid gap-1.5">
                  {l.covers.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-[13.5px] text-ink/85">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-lambda" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>

                <dl className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11.5px] text-muted">
                  <div className="flex items-center gap-1.5">
                    <Layers size={13} />
                    <dt className="sr-only">Level</dt>
                    <dd>{l.level}</dd>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Globe2 size={13} />
                    <dt className="sr-only">Language</dt>
                    <dd>{l.language}</dd>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={13} />
                    <dt className="sr-only">Length</dt>
                    <dd>{l.duration}</dd>
                  </div>
                  {l.slideCount && (
                    <div className="flex items-center gap-1.5">
                      <Presentation size={13} />
                      <dt className="sr-only">Slides</dt>
                      <dd>{l.slideCount} slides</dd>
                    </div>
                  )}
                </dl>

                {l.slides && (
                  <div className="mt-auto pt-7">
                    <a
                      href={l.slides}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
                    >
                      <Presentation size={16} /> Open slide deck <ArrowUpRight size={15} />
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {upcomingLessons.length > 0 && (
          <div className="mt-10">
            <h3 className="eyebrow mb-4">Coming next</h3>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingLessons.map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-3 rounded-xl border border-dashed border-line px-4 py-3.5 text-[14px] text-muted"
                >
                  <Clock size={15} className="shrink-0 text-lambda" /> {t}
                </li>
              ))}
            </ul>
          </div>
        )}

    </div>
  );
}
