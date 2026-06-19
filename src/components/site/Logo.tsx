import { Link } from "react-router-dom";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" aria-label="Micro Invest" className={`inline-flex items-baseline ${className}`}>
      <span className="font-display text-[22px] font-bold tracking-tight text-foreground">M</span>
      <span className="font-display text-[22px] font-bold tracking-tight text-primary">i</span>
      <span className="ml-2 hidden text-[12px] font-medium uppercase tracking-[0.22em] text-muted-foreground sm:inline">Micro Invest</span>
    </Link>
  );
}
