import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";

// Shown in the footer. Edit freely.
const builtWith = ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Lucide icons"];

export function Footer() {
  return (
    <footer className="border-t border-line/70 py-10">
      <div className="shell flex flex-col gap-5 text-sm text-muted">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.title}
          </p>
          <p className="font-mono text-xs">Ulaanbaatar · 47.92°N 106.92°E</p>
          <a href="#" className="inline-flex items-center gap-2 transition-colors hover:text-lambda">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
        <p className="border-t border-line/50 pt-5 font-mono text-[11.5px] leading-relaxed">
          Built with {builtWith.join(" · ")} — hosted on Vercel, domain via Cloudflare.
        </p>
      </div>
    </footer>
  );
}
