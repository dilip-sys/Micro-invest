import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, Menu, X, Zap, UserCheck, Scale, BadgeCheck, Repeat,
  ClipboardList, Search, MessageCircle, FileSignature, Rocket,
  Check, Handshake, Lock, Award, Star, ChevronLeft, ChevronRight, Plus, Minus,
} from "lucide-react";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { useLocale } from "@/hooks/use-locale";
import { Logo } from "./Logo";
import { ThemeLangControls } from "./ThemeLangControls";

/* ------------------------------------------------------------ motion helpers */

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: EASE },
} as const;

const HERO_IMG =
  "https://images.unsplash.com/photo-1758273705998-05655eea4635?w=1000&q=80&auto=format&fit=crop";
const CTA_IMG =
  "https://images.unsplash.com/photo-1646772281149-91ae4a9478d3?w=900&q=80&auto=format&fit=crop";

/* Section icon tile — lime square that opens centred headings */
function IconTile({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-[13px] bg-primary text-primary-foreground">
      {children}
    </span>
  );
}

function StarRow({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-px text-star ${className}`} role="img" aria-label="5 / 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden />
      ))}
    </div>
  );
}

/* ----------------------------------------------------------------------- Hero */

export function Hero() {
  const { t } = useLocale();
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "#top", label: t("nav.home"), active: true },
    { href: "#why", label: t("nav.why") },
    { href: "#how", label: t("nav.how") },
    { href: "#founders", label: t("nav.founders") },
    { href: "#faq", label: t("nav.faq") },
  ];

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  return (
    <section id="top" className="relative overflow-hidden bg-navy text-white">
      {/* lime glow */}
      <div
        className="pointer-events-none absolute -left-40 -top-40 h-[480px] w-[620px] blur-[20px]"
        style={{ background: "radial-gradient(closest-side, hsl(var(--primary) / 0.34), transparent 72%)" }}
        aria-hidden
      />

      <div className="container-page relative flex min-h-[100svh] flex-col pb-12 pt-5 sm:pt-7">
        {/* ---- nav ---- */}
        <nav className="relative flex items-center justify-between gap-4">
          <Logo tone="light" />

          <div className="hidden items-center gap-1.5 lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`rounded-full px-3.5 py-2 text-[15px] transition-colors ${
                  l.active
                    ? "font-semibold text-primary"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeLangControls compact tone="onDark" />
            <Link
              to="/ansog"
              className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[hsl(var(--navy))] transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              {t("nav.cta")}
            </Link>
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/20 text-white lg:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="relative mt-3.5 flex flex-col gap-1 border-t border-white/10 pt-3.5 lg:hidden">
            {navLinks.slice(1).map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="px-1.5 py-2.5 text-white/80"
              >
                {l.label}
              </a>
            ))}
            <Link
              to="/ansog"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full bg-primary py-3 text-center font-bold text-primary-foreground"
            >
              {t("nav.cta")}
            </Link>
          </div>
        )}

        {/* ---- hero grid ---- */}
        <div className="relative my-auto grid items-stretch gap-8 py-10 sm:py-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-11">
          {/* copy */}
          <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col pb-2">
            <motion.span
              variants={item}
              className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 px-3.5 py-1.5 text-[12.5px] tracking-[0.02em] text-white/80"
            >
              <span className="h-[7px] w-[7px] rounded-full bg-primary" />
              {t("hero.eyebrow")}
            </motion.span>

            <motion.h1
              variants={item}
              className="heading-display mt-6 text-[clamp(42px,6vw,80px)] leading-[1.0] text-white sm:mt-7"
            >
              {t("hero.title.lead")}
              <br />
              <span className="mark-lime">{t("hero.title.mark")}</span>{" "}
              <em>{t("hero.title.em")}</em>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-[30em] text-[clamp(15px,1.15vw,18px)] leading-[1.62] text-white/70 sm:mt-7"
            >
              {t("hero.sub")}
            </motion.p>

            <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-9">
              <Link
                to="/ansog"
                className="group inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground"
              >
                {t("hero.cta.account")}
                <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a href="#how" className="group inline-flex items-center gap-2 px-2 py-3.5 text-[15px] font-semibold text-white">
                {t("hero.cta.secondary")}
                <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-auto pt-10 sm:pt-12">
              <div className="mb-4 text-[11.5px] uppercase tracking-[0.16em] text-white/40">{t("hero.logos")}</div>
              <div className="flex flex-wrap items-center gap-6 sm:gap-10">
                {["Café Nord", "Loop Studio", "Vävd", "Nordkraft"].map((n) => (
                  <span key={n} className="whitespace-nowrap text-[19px] font-extrabold tracking-[-0.02em] text-white/55">
                    {n}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* media */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="relative min-h-[400px] lg:min-h-[480px]"
          >
            <img
              src={HERO_IMG}
              alt=""
              className="h-full min-h-[400px] w-full rounded-[22px] object-cover lg:min-h-[480px]"
            />

            {/* floating cards (desktop) */}
            <div className="pointer-events-none absolute inset-0 hidden sm:block">
              {/* sparkles */}
              <svg viewBox="0 0 24 24" className="absolute -left-5 top-[120px] h-8 w-8" aria-hidden>
                <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="#fff" />
              </svg>
              <svg viewBox="0 0 24 24" className="absolute -right-4 bottom-[128px] h-6 w-6" aria-hidden>
                <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="hsl(var(--primary))" />
              </svg>

              {/* top white card */}
              <div className="absolute -left-4 top-6 min-w-[188px] rounded-[14px] bg-white px-4 py-3.5 text-foreground shadow-[0_22px_50px_-22px_rgba(0,0,0,0.45)]">
                <div className="text-[11px] text-muted-foreground">{t("hero.fc1.l")}</div>
                <div className="mt-1 text-[21px] font-extrabold tracking-[-0.02em]">{t("hero.fc1.v")}</div>
                <div className="mt-1.5 flex items-center justify-between gap-2.5">
                  <span className="text-[11.5px] text-muted-foreground">{t("hero.fc1.s")}</span>
                  <span className="rounded-full bg-[#e7f6ea] px-1.5 py-0.5 text-[11px] font-bold text-[#2c7a3f]">{t("hero.fc1.b")}</span>
                </div>
              </div>

              {/* bottom lime card */}
              <div className="absolute -right-3.5 bottom-7 min-w-[188px] animate-float rounded-[14px] bg-primary px-4 py-3.5 text-primary-foreground shadow-[0_22px_50px_-22px_rgba(0,0,0,0.35)]">
                <div className="text-[11px] text-primary-foreground/60">{t("hero.fc2.l")}</div>
                <div className="mt-1 text-[21px] font-extrabold tracking-[-0.02em]">{t("hero.fc2.v")}</div>
                <div className="mt-1.5 flex items-center justify-between gap-2.5">
                  <span className="text-[11.5px] text-primary-foreground/60">{t("hero.fc2.s")}</span>
                  <span className="rounded-full bg-black/15 px-1.5 py-0.5 text-[11px] font-bold text-primary-foreground">{t("hero.fc2.b")}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- Features */

const FEATURES = [
  { icon: Zap, k: "f1" },
  { icon: UserCheck, k: "f2" },
  { icon: Scale, k: "f3" },
];

export function Features() {
  const { t } = useLocale();
  return (
    <section className="container-page pb-10 pt-16 sm:pb-16 sm:pt-24">
      <motion.div {...reveal} className="mx-auto max-w-xl text-center">
        <IconTile><Repeat className="h-5 w-5" /></IconTile>
        <h2 className="heading-display mt-5 text-[clamp(28px,4vw,44px)]">{t("feat.title")}</h2>
        <p className="mx-auto mt-4 max-w-[30em] leading-relaxed text-muted-foreground">{t("feat.sub")}</p>
      </motion.div>

      <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-3">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.k}
            {...reveal}
            transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
            className="flex flex-col items-center text-center rounded-[18px] border border-border bg-card p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[hsl(var(--border))] hover:shadow-md"
          >
            <IconTile><f.icon className="h-5 w-5" /></IconTile>
            <h3 className="mt-5 text-xl font-bold tracking-[-0.01em]">{t(`feat.${f.k}.t`)}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{t(`feat.${f.k}.d`)}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------- Why founders choose (2×2) */

function MiniCheck({ on = true }: { on?: boolean }) {
  return (
    <span className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full ${on ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
      <Check className="h-3 w-3" />
    </span>
  );
}

export function WhyFounders() {
  const { t } = useLocale();
  return (
    <section id="why" className="container-page py-14 sm:py-20">
      <motion.div {...reveal} className="mx-auto max-w-[660px] text-center">
        <IconTile><BadgeCheck className="h-5 w-5" /></IconTile>
        <h2 className="heading-display mt-5 text-[clamp(28px,4vw,44px)]">{t("whyf.title")}</h2>
        <p className="mx-auto mt-4 max-w-[34em] leading-relaxed text-muted-foreground">{t("whyf.sub")}</p>
      </motion.div>

      <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 xl:grid-cols-4">
        {/* A — reply timeline */}
        <motion.div {...reveal} className="flex flex-col gap-5 rounded-[22px] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center gap-3">
            <IconTile><Check className="h-4 w-4" /></IconTile>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-[13px] font-bold text-foreground">{t("whyf.a.val")}</span>
          </div>
          <div>
            <h3 className="text-[17px] font-bold tracking-[-0.01em]">{t("whyf.a.t")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("whyf.a.d")}</p>
          </div>
          <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
            {[t("hero.card.step1"), t("hero.card.step2"), t("hero.card.step3")].map((s) => (
              <div key={s} className="flex items-center gap-2 text-muted-foreground">
                <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span className="text-[12.5px]">{s}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* B — no fees */}
        <motion.div {...reveal} transition={{ duration: 0.6, ease: EASE, delay: 0.06 }} className="flex flex-col gap-5 rounded-[22px] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center gap-3">
            <IconTile><Scale className="h-4 w-4" /></IconTile>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-[13px] font-bold text-foreground">{t("whyf.b.r1v")}</span>
          </div>
          <div>
            <h3 className="text-[17px] font-bold tracking-[-0.01em]">{t("whyf.b.t")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("whyf.b.d")}</p>
          </div>
          <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
            {[
              [t("whyf.b.r1"), t("whyf.b.r1v")],
              [t("whyf.b.r2"), t("whyf.b.r2v")],
              [t("whyf.b.r3"), t("whyf.b.r3v")],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between">
                <span className="text-[12.5px] text-muted-foreground">{k}</span>
                <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold">
                  {v} <Check className="h-3 w-3 text-primary" />
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* C — loan or partnership */}
        <motion.div {...reveal} transition={{ duration: 0.6, ease: EASE, delay: 0.12 }} className="flex flex-col gap-5 rounded-[22px] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center gap-3">
            <IconTile><Handshake className="h-4 w-4" /></IconTile>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-[13px] font-bold text-foreground">{t("whyf.c.loan")} / {t("whyf.c.partner")}</span>
          </div>
          <div>
            <h3 className="text-[17px] font-bold tracking-[-0.01em]">{t("whyf.c.t")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("whyf.c.d")}</p>
          </div>
          <div className="mt-auto border-t border-border pt-4">
            <div className="flex gap-1.5 rounded-[10px] bg-muted p-1">
              <span className="flex-1 rounded-md py-2 text-center text-[12px] font-semibold text-muted-foreground">{t("whyf.c.loan")}</span>
              <span className="flex-1 rounded-md bg-primary py-2 text-center text-[12px] font-bold text-primary-foreground">{t("whyf.c.partner")}</span>
            </div>
          </div>
        </motion.div>

        {/* D — data protected */}
        <motion.div {...reveal} transition={{ duration: 0.6, ease: EASE, delay: 0.18 }} className="flex flex-col gap-5 rounded-[22px] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center gap-3">
            <IconTile><Lock className="h-4 w-4" /></IconTile>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-[13px] font-bold text-foreground">{t("whyf.d.gdpr")}</span>
          </div>
          <div>
            <h3 className="text-[17px] font-bold tracking-[-0.01em]">{t("whyf.d.t")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("whyf.d.d")}</p>
          </div>
          <div className="mt-auto border-t border-border pt-4">
            <div className="flex gap-1.5">
              <span className="h-1.5 flex-1 rounded-full bg-primary" />
              <span className="h-1.5 flex-1 rounded-full bg-muted" />
              <span className="h-1.5 flex-1 rounded-full bg-muted" />
            </div>
            <p className="mt-2 text-[12px] text-muted-foreground">
              {t("whyf.d.never1")} <span className="font-bold text-foreground">{t("whyf.d.never2")}</span>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- How it works */

const HOW_STEPS = [
  { icon: ClipboardList, k: "s1" },
  { icon: Search, k: "s2" },
  { icon: MessageCircle, k: "s3" },
  { icon: FileSignature, k: "s4" },
  { icon: Rocket, k: "s5" },
];

export function HowItWorks() {
  const { t } = useLocale();
  return (
    <section id="how" className="bg-navy text-white">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="max-w-[640px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-[12.5px] text-white/80">
            <span className="h-[7px] w-[7px] rounded-full bg-primary" />
            {t("how.eyebrow")}
          </span>
          <h2 className="heading-display mt-5 text-[clamp(28px,4vw,44px)] text-white">
            {t("how.title")} <em className="text-primary">{t("how.title.em")}</em>
          </h2>
          <p className="mt-4 leading-relaxed text-white/65">{t("how.sub")}</p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-5">
          {HOW_STEPS.map((s, i) => (
            <motion.div
              key={s.k}
              {...reveal}
              transition={{ duration: 0.5, ease: EASE, delay: i * 0.07 }}
              className="flex flex-col items-center text-center rounded-[18px] border border-white/10 bg-white/[0.04] p-6"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <s.icon className="h-[19px] w-[19px]" />
              </span>
              <div className="mt-4 text-xs font-bold text-primary">{`0${i + 1}`}</div>
              <h3 className="mt-1.5 text-[17px] font-bold">{t(`how.${s.k}.t`)}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-white/60">{t(`how.${s.k}.d`)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Testimonials */

const TESTIMONIALS = [
  { img: "https://randomuser.me/api/portraits/women/44.jpg", name: "Sofie Lund", role: "Café Nord · Aarhus, DK", q: "tst.q1" },
  { img: "https://randomuser.me/api/portraits/men/32.jpg", name: "Markus Hansen", role: "Loop Studio · Oslo, NO", q: "tst.q2" },
  { img: "https://randomuser.me/api/portraits/women/68.jpg", name: "Astrid Karlsson", role: "Vävd · Stockholm, SE", q: "tst.q3" },
  { img: "https://randomuser.me/api/portraits/men/52.jpg", name: "Emil Berg", role: "Nordkraft · Bergen, NO", q: "tst.q4" },
  { img: "https://randomuser.me/api/portraits/women/65.jpg", name: "Nora Lind", role: "Brygga · Malmö, SE", q: "tst.q5" },
];

export function Testimonials() {
  const { t } = useLocale();
  const [active, setActive] = useState(1);
  const reduce = useReducedMotion();

  const CARD = 380;
  const GAP = 24;

  return (
    <section id="founders" className="container-page py-16 sm:py-24">
      <motion.div {...reveal} className="mx-auto max-w-[660px] text-center">
        <IconTile><Award className="h-5 w-5" /></IconTile>
        <h2 className="heading-display mt-5 text-[clamp(28px,4vw,44px)]">
          {t("tst.title")} <em className="not-italic">{t("tst.title.em")}</em>
        </h2>
        <p className="mx-auto mt-4 max-w-[34em] leading-relaxed text-muted-foreground">{t("tst.sub")}</p>
      </motion.div>

      <div
        className="mt-10 py-10 sm:mt-12"
        style={{
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
          maskImage: "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
        }}
      >
        <div
          className="flex gap-6"
          style={{
            transform: `translateX(calc(50% - ${CARD / 2}px - ${active * (CARD + GAP)}px))`,
            transition: reduce ? "none" : "transform .55s cubic-bezier(.22,1,.36,1)",
          }}
        >
          {TESTIMONIALS.map((item, i) => {
            const on = i === active;
            return (
              <figure
                key={item.name}
                className="m-0 shrink-0 rounded-[22px] border p-7"
                style={{
                  flex: "0 0 380px",
                  maxWidth: 380,
                  background: on ? "hsl(var(--primary))" : "hsl(var(--surface))",
                  borderColor: on ? "transparent" : "hsl(var(--border))",
                  boxShadow: "rgb(20 21 15 / 15%) 0px 30px 20px -14px",
                  opacity: on ? 1 : 0.6,
                  transform: on ? "scale(1)" : "scale(0.94)",
                  transition: "all .5s cubic-bezier(.22,1,.36,1)",
                  color: "hsl(var(--foreground))",
                }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="h-12 w-12 rounded-full border-2 object-cover"
                      style={{ borderColor: on ? "hsl(var(--foreground))" : "hsl(var(--border))" }}
                    />
                    <div>
                      <div className="text-[15px] font-bold">{item.name}</div>
                      <div className="text-xs" style={{ color: on ? "hsl(var(--foreground) / 0.62)" : "hsl(var(--muted-foreground))" }}>
                        {item.role}
                      </div>
                    </div>
                  </div>
                  <StarRow />
                </div>
                <blockquote className="mt-5 text-[15.5px] leading-relaxed" style={{ color: on ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))" }}>
                  &ldquo;{t(item.q)}&rdquo;
                </blockquote>
              </figure>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-3.5">
        <button
          onClick={() => setActive((a) => Math.max(0, a - 1))}
          aria-label="Previous"
          disabled={active === 0}
          className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-border bg-surface text-foreground transition-opacity disabled:opacity-40"
        >
          <ChevronLeft className="h-[18px] w-[18px]" />
        </button>
        <button
          onClick={() => setActive((a) => Math.min(TESTIMONIALS.length - 1, a + 1))}
          aria-label="Next"
          disabled={active === TESTIMONIALS.length - 1}
          className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-40"
        >
          <ChevronRight className="h-[18px] w-[18px]" />
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ FAQ */

export function FAQ() {
  const { t } = useLocale();
  const items = [1, 2, 3, 4, 5];
  return (
    <section id="faq" className="container-page py-10 pb-16 sm:py-16 sm:pb-24">
      <div className="grid gap-8 md:grid-cols-2 md:gap-14">
        <motion.div {...reveal}>
          <span className="chip-dot">{t("faq.eyebrow")}</span>
          <h2 className="heading-display mt-5 text-[clamp(28px,4vw,42px)]">{t("faq.title")}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t("faq.sub")}</p>
        </motion.div>

        <motion.div {...reveal} transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}>
          <Accordion type="single" collapsible defaultValue="q1" className="flex flex-col gap-3">
            {items.map((i) => (
              <AccordionItem
                key={i}
                value={`q${i}`}
                className="group rounded-[16px] border border-border bg-card px-5"
              >
                <AccordionTrigger className="py-[18px] text-left text-base font-bold hover:no-underline [&>svg:last-of-type]:hidden">
                  <span className="flex-1">{t(`faq.q${i}`)}</span>
                  <Plus className="h-[18px] w-[18px] shrink-0 text-muted-foreground group-data-[state=open]:hidden" />
                  <Minus className="h-[18px] w-[18px] shrink-0 text-foreground group-data-[state=closed]:hidden" />
                </AccordionTrigger>
                <AccordionContent className="pb-[18px] text-[14.5px] leading-relaxed text-muted-foreground">
                  {t(`faq.a${i}`)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- FinalCTA */

export function FinalCTA() {
  const { t } = useLocale();
  return (
    <section id="cta" className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="container-page relative grid items-stretch gap-6 pt-10 sm:pt-16 lg:grid-cols-[1.2fr_0.8fr]">
        <svg viewBox="0 0 200 200" className="pointer-events-none absolute -top-5 right-[34%] h-60 w-60 opacity-[0.18]" aria-hidden>
          <path d="M20 100 L80 40 L80 80 L140 20" stroke="hsl(var(--primary-foreground))" strokeWidth="14" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <motion.div {...reveal} className="relative pb-10 sm:pb-16">
          <h2 className="heading-display text-[clamp(28px,4vw,46px)] leading-[1.06] text-primary-foreground">
            {t("cta.title")}
            <br />
            {t("cta.title.em")}
          </h2>
          <p className="mt-4 max-w-[32em] leading-relaxed text-primary-foreground/75">{t("cta.body")}</p>
          <Link
            to="/ansog"
            className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-navy px-7 py-3.5 text-base font-bold text-white"
          >
            {t("cta.btn2")} <ArrowRight className="h-[18px] w-[18px]" />
          </Link>
        </motion.div>
        <div className="relative hidden self-stretch py-[22px] lg:block">
          <img src={CTA_IMG} alt="" className="h-full min-h-[300px] w-full rounded-[18px] object-cover" />
        </div>
      </div>
    </section>
  );
}
