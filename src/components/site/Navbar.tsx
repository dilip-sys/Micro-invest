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
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:pt-4">
      <nav
        className={`mx-auto flex h-14 max-w-[1100px] items-center justify-between gap-4 rounded-2xl px-4 transition-all duration-300 sm:px-5 ${
          scrolled || open
            ? "border border-border/60 bg-background/80 shadow-md backdrop-blur-xl"
            : "border border-transparent bg-background/30 backdrop-blur-md"
        }`}
      >
        <Logo />
        <div className="hidden items-center gap-1 md:flex">
          <a href="/#why" className={linkClass}>{t("nav.why")}</a>
          <a href="/#how" className={linkClass}>{t("nav.how")}</a>
          <a href="/#safety" className={linkClass}>{t("nav.safety")}</a>
          <a href="/#about" className={linkClass}>{t("nav.about")}</a>
          <a href="/#faq" className={linkClass}>{t("nav.faq")}</a>
        </div>
        <div className="flex items-center gap-2">
          <ThemeLangControls compact />
          <Button asChild size="sm" className="hidden cursor-pointer rounded-xl shadow-glow md:inline-flex">
            <Link to="/ansog">{t("nav.cta")} <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
          </Button>
          <Button variant="ghost" size="icon" className="cursor-pointer md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>
      {open && (
        <div className="mx-auto mt-2 max-w-[1100px] rounded-2xl border border-border/60 bg-background/95 p-2 shadow-md backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1 p-2">
            <a href="/#why" className={linkClass} onClick={() => setOpen(false)}>{t("nav.why")}</a>
            <a href="/#how" className={linkClass} onClick={() => setOpen(false)}>{t("nav.how")}</a>
            <a href="/#safety" className={linkClass} onClick={() => setOpen(false)}>{t("nav.safety")}</a>
            <a href="/#about" className={linkClass} onClick={() => setOpen(false)}>{t("nav.about")}</a>
            <a href="/#faq" className={linkClass} onClick={() => setOpen(false)}>{t("nav.faq")}</a>
            <Button asChild className="mt-2 w-full cursor-pointer rounded-xl">
              <Link to="/ansog" onClick={() => setOpen(false)}>{t("nav.cta")}</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
