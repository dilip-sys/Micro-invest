import { Link } from "react-router-dom";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" aria-label="Micro Invest" className={`group inline-flex items-center gap-2.5 ${className}`}>
      {/* Monogram mark — evergreen tile with an ascending "ledger" bar */}
      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-primary text-primary-foreground shadow-[var(--shadow-sm)] transition-transform duration-300 group-hover:-translate-y-0.5">
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden>
          {/* ascending bars — capital that grows */}
          <rect x="9" y="20" width="3.5" height="7" rx="1" fill="currentColor" opacity="0.55" />
          <rect x="16.25" y="15" width="3.5" height="12" rx="1" fill="currentColor" opacity="0.8" />
          <rect x="23.5" y="9" width="3.5" height="18" rx="1" fill="currentColor" />
        </svg>
      </span>
      <span className="hidden flex-col leading-none sm:flex">
        <span className="font-display text-[15px] font-bold tracking-tight text-foreground">Micro Invest</span>
        <span className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.24em] text-muted-foreground">Private Capital</span>
      </span>
    </Link>
  );
}
