import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line/70 py-10">
      <div className="shell flex flex-col items-start justify-between gap-4 text-sm text-muted sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.title}
        </p>
        <p className="font-mono text-xs">Ulaanbaatar · 47.92°N 106.92°E</p>
        <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-lambda">
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}
