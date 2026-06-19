import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { useLocale } from "@/hooks/use-locale";
import { Mail, MapPin } from "lucide-react";

export function Footer() {
  const { t } = useLocale();
  return (
    <footer className="border-t border-border/60 bg-background-alt">
      <div className="container-page grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm font-display italic text-muted-foreground">
            {t("footer.tagline")}
          </p>
        </div>
        <div>
          <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{t("footer.product")}</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/#how" className="text-muted-foreground hover:text-primary">{t("nav.how")}</a></li>
            <li><a href="/#criteria" className="text-muted-foreground hover:text-primary">{t("nav.criteria")}</a></li>
            <li><Link to="/ansog" className="text-muted-foreground hover:text-primary">{t("nav.cta")}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{t("footer.contact")}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> hej@micro-invest.ai</li>
            <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> København · Oslo · Stockholm</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-muted-foreground">
          <span>{t("footer.copy")}</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground">{t("footer.terms")}</a>
            <a href="#" className="hover:text-foreground">{t("footer.privacy")}</a>
            <Link to="/admin" className="hover:text-foreground">{t("nav.admin")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
