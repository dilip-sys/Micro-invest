import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/use-locale";
import { Logo } from "./Logo";
import { ThemeLangControls } from "./ThemeLangControls";

const linkClass = "rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

export function Navbar() {
  const { t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "border-b border-border/60 bg-background/80 backdrop-blur-xl" : "border-b border-transparent bg-background/40 backdrop-blur-md"
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />
        <div className="hidden items-center gap-1 md:flex">
          <a href="/#how" className={linkClass}>{t("nav.how")}</a>
          <a href="/#criteria" className={linkClass}>{t("nav.criteria")}</a>
          <a href="/#about" className={linkClass}>{t("nav.about")}</a>
          <a href="/#faq" className={linkClass}>{t("nav.faq")}</a>
        </div>
        <div className="flex items-center gap-2">
          <ThemeLangControls compact />
          <Button asChild size="sm" className="hidden rounded-xl shadow-glow md:inline-flex">
            <Link to="/ansog">{t("nav.cta")} <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-border/60 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            <a href="/#how" className={linkClass} onClick={() => setOpen(false)}>{t("nav.how")}</a>
            <a href="/#criteria" className={linkClass} onClick={() => setOpen(false)}>{t("nav.criteria")}</a>
            <a href="/#about" className={linkClass} onClick={() => setOpen(false)}>{t("nav.about")}</a>
            <a href="/#faq" className={linkClass} onClick={() => setOpen(false)}>{t("nav.faq")}</a>
            <Button asChild className="mt-2 w-full rounded-xl">
              <Link to="/ansog" onClick={() => setOpen(false)}>{t("nav.cta")}</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
