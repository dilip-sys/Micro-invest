import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { useLocale } from "@/hooks/use-locale";
import { Mail, MapPin, ArrowRight } from "lucide-react";

export function Footer() {
  const { t } = useLocale();
  return (
    <footer className="bg-navy text-white">
      <div className="container-page pt-12 sm:pt-16">
          <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
            {/* brand + newsletter */}
            <div>
              <Logo tone="light" />
              <p className="mt-5 max-w-[18em] text-lg font-semibold leading-snug">{t("footer.tagline")}</p>
              <div className="mt-6">
                <div className="mb-2.5 text-[13px] text-white/60">{t("footer.subscribe")}</div>
                <form
                  className="flex max-w-[340px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] py-1.5 pl-4 pr-1.5"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input
                    type="email"
                    placeholder={t("footer.email.ph")}
                    className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[9px] bg-primary text-primary-foreground"
                  >
                    <ArrowRight className="h-[17px] w-[17px]" />
                  </button>
                </form>
              </div>
            </div>

            {/* company */}
            <div>
              <div className="mb-4 text-xs uppercase tracking-[0.16em] text-white/40">{t("footer.company")}</div>
              <div className="flex flex-col gap-3 text-[14.5px]">
                <a href="/#why" className="text-white/70 transition-colors hover:text-primary">{t("nav.why")}</a>
                <a href="/#how" className="text-white/70 transition-colors hover:text-primary">{t("nav.how")}</a>
                <a href="/#founders" className="text-white/70 transition-colors hover:text-primary">{t("nav.founders")}</a>
                <Link to="/ansog" className="text-white/70 transition-colors hover:text-primary">{t("nav.cta")}</Link>
              </div>
            </div>

            {/* resources */}
            <div>
              <div className="mb-4 text-xs uppercase tracking-[0.16em] text-white/40">{t("footer.resources")}</div>
              <div className="flex flex-col gap-3 text-[14.5px]">
                <a href="/#faq" className="text-white/70 transition-colors hover:text-primary">{t("nav.faq")}</a>
                <a href="#" className="text-white/70 transition-colors hover:text-primary">{t("footer.terms")}</a>
                <a href="#" className="text-white/70 transition-colors hover:text-primary">{t("footer.privacy")}</a>
                <Link to="/admin" className="text-white/70 transition-colors hover:text-primary">{t("footer.contact")}</Link>
              </div>
            </div>

            {/* contact */}
            <div>
              <div className="mb-4 text-xs uppercase tracking-[0.16em] text-white/40">{t("footer.getintouch")}</div>
              <div className="flex flex-col gap-3 text-[14.5px] text-white/70">
                <span className="inline-flex items-center gap-2"><Mail className="h-[15px] w-[15px] text-primary" /> hej@micro-invest.ai</span>
                <span className="inline-flex items-center gap-2"><MapPin className="h-[15px] w-[15px] text-primary" /> København · Oslo · Stockholm</span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-3.5 border-t border-white/10 py-6 text-[12.5px] text-white/50">
            <span>{t("footer.copy")}</span>
            <div className="flex gap-5">
              <a href="#" className="transition-colors hover:text-white">{t("footer.terms")}</a>
              <a href="#" className="transition-colors hover:text-white">{t("footer.privacy")}</a>
              <Link to="/admin" className="transition-colors hover:text-white">{t("nav.admin")}</Link>
            </div>
          </div>
        </div>
    </footer>
  );
}
