import { Link } from "react-router-dom";

export function Logo({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <Link to="/" aria-label="Micro Invest" className={`group inline-flex items-center gap-2.5 ${className}`}>
      {/* Monogram mark — lime tile with an ascending "ledger" bar */}
      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-[10px] bg-primary text-primary-foreground transition-transform duration-300 group-hover:-translate-y-0.5">
        <svg viewBox="0 0 36 36" className="h-6 w-6" aria-hidden>
          {/* ascending bars — capital that grows */}
          <rect x="8" y="20" width="4" height="8" rx="1.2" fill="currentColor" opacity="0.55" />
          <rect x="16" y="14" width="4" height="14" rx="1.2" fill="currentColor" opacity="0.8" />
          <rect x="24" y="9" width="4" height="19" rx="1.2" fill="currentColor" />
        </svg>
      </span>
      <span className={`text-[19px] font-extrabold tracking-[-0.02em] ${light ? "text-white" : "text-foreground"}`}>
        Micro&nbsp;Invest
      </span>
    </Link>
  );
}
