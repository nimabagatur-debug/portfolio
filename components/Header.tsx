"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ page = "home" }: { page?: "home" | "simulators" }) {
  const onHome = page === "home";
  const linkFor = (n: { id: string; href?: string }) => n.href ?? (onHome ? `#${n.id}` : `/#${n.id}`);
  const [active, setActive] = useState<string>(onHome ? "" : page);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id, href }) => {
      if (href || !onHome) return;
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line/60 bg-bg/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between">
        <a href={onHome ? "#top" : "/"} className="group flex items-center gap-3" aria-label={`${site.name} — back to top`}>
          <Logo />
          <span className="hidden font-display text-sm font-semibold tracking-tight sm:block">{site.name}</span>
        </a>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={linkFor(n)}
                  className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors ${
                    active === n.id ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                  aria-current={active === n.id ? "true" : undefined}
                >
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-lambda/10 ring-1 ring-lambda/30"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink xl:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] bg-bg/95 backdrop-blur-xl xl:hidden"
          >
            <ul className="shell flex flex-col pt-6">
              {nav.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    href={linkFor(n)}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-line/60 py-5 font-display text-2xl"
                  >
                    <span className="font-mono text-xs text-lambda">0{i + 1}</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Logo() {
  return (
    <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <circle cx="5" cy="6" r="2" className="fill-lambda" />
        <circle cx="19" cy="6" r="2" className="fill-signal" />
        <circle cx="12" cy="18" r="2" className="fill-lambda" />
        <path d="M5 6 L19 6 L12 18 Z" fill="none" className="stroke-muted" strokeWidth="1.2" />
      </svg>
      <span className="absolute -right-0.5 -top-0.5 h-2 w-2 animate-pulseDot rounded-full bg-lambda" />
    </span>
  );
}
