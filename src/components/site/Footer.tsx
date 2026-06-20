import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { useLocale } from "@/hooks/use-locale";
import { Mail, MapPin, ShieldCheck } from "lucide-react";

export function Footer() {
  const { t } = useLocale();
  return (
    <footer className="border-t border-border bg-background-alt">
      <div className="container-page grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-6 max-w-sm text-lg font-medium leading-snug text-foreground">
            {t("footer.tagline")}
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary">
            <ShieldCheck className="h-3.5 w-3.5" /> {t("trust.t3")}
          </div>
        </div>
        <div>
          <h4 className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">{t("footer.product")}</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="/#why" className="text-muted-foreground transition-colors hover:text-primary">{t("nav.why")}</a></li>
            <li><a href="/#how" className="text-muted-foreground transition-colors hover:text-primary">{t("nav.how")}</a></li>
            <li><a href="/#safety" className="text-muted-foreground transition-colors hover:text-primary">{t("nav.safety")}</a></li>
            <li><Link to="/ansog" className="text-muted-foreground transition-colors hover:text-primary">{t("nav.cta")}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">{t("footer.contact")}</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-primary" /> hej@micro-invest.ai</li>
            <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-primary" /> København · Oslo · Stockholm</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-6 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
          <span>{t("footer.copy")}</span>
          <div className="flex gap-5">
            <a href="#" className="transition-colors hover:text-foreground">{t("footer.terms")}</a>
            <a href="#" className="transition-colors hover:text-foreground">{t("footer.privacy")}</a>
            <Link to="/admin" className="transition-colors hover:text-foreground">{t("nav.admin")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
