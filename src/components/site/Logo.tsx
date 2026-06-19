import { Link } from "react-router-dom";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" aria-label="Micro Invest" className={`group inline-flex items-center gap-2.5 ${className}`}>
      {/* Monogram mark — navy badge with gold "M" serif */}
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-primary shadow-sm ring-1 ring-primary/30 transition-colors duration-200 group-hover:ring-primary/60">
        <span className="font-display text-[19px] font-bold leading-none">M</span>
        <span className="absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
      </span>
      <span className="hidden flex-col leading-none sm:flex">
        <span className="font-display text-[15px] font-bold tracking-tight text-foreground">Micro Invest</span>
        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Private Capital</span>
      </span>
    </Link>
  );
}
