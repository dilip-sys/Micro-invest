import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, ClipboardList, Search, MessageCircle, FileSignature, Rocket,
  ShieldCheck, HeartHandshake, TrendingUp, Clock, Globe2, Coins,
  Check, X, Quote, Lock, ReceiptText, KeyRound, Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLocale } from "@/hooks/use-locale";

/* ------------------------------------------------------------ motion + shared */

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: EASE },
} as const;

/* Accessible star rating — single source of truth, exposed to assistive tech */
function StarRating({ value = 5, className = "" }: { value?: number; className?: string }) {
  return (
    <div className={`flex items-center gap-0.5 text-primary ${className}`} role="img" aria-label={`${value} / 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden />
      ))}
    </div>
  );
}

/* Section heading — varies by alignment so the page never flattens into one rhythm */
function Heading({
  eyebrow, title, em, sub, align = "left", className = "",
}: { eyebrow: string; title: string; em?: string; sub?: string; align?: "left" | "center"; className?: string }) {
  return (
    <motion.div {...reveal} className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      <div className={align === "center" ? "flex justify-center" : ""}>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="heading-display mt-5 text-[2.1rem] sm:text-4xl lg:text-[2.85rem]">
        {title} {em && <em>{em}</em>}
      </h2>
      {sub && <p className="mt-4 leading-relaxed text-muted-foreground">{sub}</p>}
    </motion.div>
  );
}

/* ----------------------------------------------------------------------- Hero */

export function Hero() {
  const { t } = useLocale();
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  const steps = [t("hero.card.step1"), t("hero.card.step2"), t("hero.card.step3")];

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-hero" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-70" aria-hidden />

      <div className="container-page relative pt-28 sm:pt-32">
        <div className="grid items-center gap-14 pb-4 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <motion.div variants={container} initial="hidden" animate="show" className="lg:col-span-6">
            <motion.span variants={item} className="eyebrow">{t("hero.eyebrow")}</motion.span>

            <motion.h1 variants={item} className="heading-display mt-6 text-[3rem] leading-[1.0] sm:text-6xl lg:text-[4.5rem]">
              {t("hero.title")} <em className="mark-underline">{t("hero.title.em")}</em>
            </motion.h1>

            <motion.p variants={item} className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("hero.sub")}
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="group w-full cursor-pointer px-6 sm:w-auto">
                <Link to="/ansog">
                  {t("hero.cta.primary")}
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <a href="#how" className="group inline-flex items-center gap-1.5 px-1 text-sm font-medium text-foreground">
                {t("hero.cta.secondary")}
                <ArrowRight className="h-4 w-4 text-primary transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </motion.div>

            <motion.p variants={item} className="mt-6 flex items-center gap-2 font-mono text-[12px] tracking-tight text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" /> {t("hero.cta.note")}
            </motion.p>

            <motion.div variants={item} className="mt-8 flex items-center gap-3 border-t border-border pt-7">
              <StarRating />
              <p className="text-sm text-muted-foreground">{t("hero.social")}</p>
            </motion.div>
          </motion.div>

          {/* Visual: an honest "reply promise" ledger card */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="relative lg:col-span-6"
          >
            <div className="pointer-events-none absolute -inset-8 aurora blur-2xl" aria-hidden />
            <div className="relative mx-auto max-w-md">
              <div className="card-elevated overflow-hidden p-6 shadow-[var(--shadow-lg)] sm:p-7">
                {/* header */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{t("hero.card.ref")}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {t("hero.card.status")}
                  </span>
                </div>

                {/* headline figure: the real 7-day promise */}
                <div className="mt-7">
                  <div className="stat-figure text-5xl sm:text-6xl">{t("proof.n2")}</div>
                  <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{t("proof.l2")}</div>
                </div>

                {/* ledger timeline — the line draws itself in (pure CSS, always ends visible) */}
                <div className="relative mt-8 border-t border-border pt-7">
                  <span
                    className="absolute left-[9px] top-7 w-px origin-top bg-primary/30 motion-safe:animate-draw-y"
                    style={{ height: "calc(100% - 3.4rem)", animationDelay: "0.5s" }}
                    aria-hidden
                  />
                  <ul className="space-y-5">
                    {steps.map((s) => (
                      <li key={s} className="relative flex items-center gap-4">
                        <span className="relative z-10 flex h-[19px] w-[19px] items-center justify-center rounded-full bg-primary text-primary-foreground ring-4 ring-card">
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="text-sm font-medium text-foreground">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* footer reassurance — no fabricated applicant */}
                <div className="mt-7 flex items-center gap-2.5 border-t border-border pt-5 text-sm text-muted-foreground">
                  <HeartHandshake className="h-4 w-4 text-primary" />
                  {t("trust.t2")}
                </div>
              </div>

              {/* floating accent badges */}
              <div className="absolute -right-4 top-6 hidden animate-float rounded-lg border border-border bg-surface px-3.5 py-2.5 shadow-[var(--shadow-md)] sm:block">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium text-foreground">{t("trust.t3")}</span>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 hidden rounded-lg border border-border bg-surface px-3.5 py-2.5 shadow-[var(--shadow-md)] sm:block">
                <div className="flex items-center gap-2">
                  <Globe2 className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium text-foreground">{t("trust.t4")}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <TrustMarquee />
    </section>
  );
}

/* --------------------------------------------------------------- Trust marquee */

function TrustMarquee() {
  const { t } = useLocale();
  const items = [
    { icon: Clock, label: t("trust.t1") },
    { icon: HeartHandshake, label: t("trust.t2") },
    { icon: ShieldCheck, label: t("trust.t3") },
    { icon: Globe2, label: t("trust.t4") },
  ];
  const loop = [...items, ...items];
  return (
    <div className="relative mt-16 border-y border-border bg-background-alt py-4" aria-hidden>
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-14 pr-14">
          {loop.map((item, i) => (
            <div key={i} className="flex shrink-0 items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-foreground">
              <item.icon className="h-4 w-4 text-primary" />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- Proof band */

const PROOF = [1, 2, 3, 4];

export function ProofBand() {
  const { t } = useLocale();
  return (
    <section className="container-page py-16 sm:py-20">
      <motion.dl
        {...reveal}
        className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4"
      >
        {PROOF.map((i) => (
          <div key={i} className="bg-background-alt px-6 py-8 sm:px-8 sm:py-10">
            <dd className="stat-figure text-4xl text-foreground sm:text-5xl">{t(`proof.n${i}`)}</dd>
            <dt className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{t(`proof.l${i}`)}</dt>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}

/* --------------------------------------------------------------------- Why us */

const WHY_ROWS = [1, 2, 3, 4];

export function WhyUs() {
  const { t } = useLocale();
  return (
    <section id="why" className="container-page py-24 sm:py-28">
      <Heading align="center" eyebrow={t("why.eyebrow")} title={t("why.title")} em={t("why.title.em")} sub={t("why.sub")} />

      <motion.div {...reveal} transition={{ duration: 0.6, ease: EASE, delay: 0.1 }} className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
        {/* Them */}
        <div className="rounded-xl border border-border bg-background-alt p-7 sm:p-8">
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">{t("why.them")}</div>
          <ul className="mt-7 space-y-4">
            {WHY_ROWS.map((i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <X className="h-3 w-3" />
                </span>
                <span>{t(`why.row${i}.them`)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Us */}
        <div className="relative rounded-xl border border-primary/30 bg-card p-7 shadow-[var(--shadow-md)] sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="font-display text-base font-bold text-foreground">Micro Invest</span>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-primary">
              {t("why.us")}
            </span>
          </div>
          <ul className="mt-7 space-y-4">
            {WHY_ROWS.map((i) => (
              <li key={i} className="flex items-start gap-3 text-sm font-medium text-foreground">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-3 w-3" />
                </span>
                <span>{t(`why.row${i}.us`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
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
    <section id="how" className="bg-background-alt py-24 sm:py-28">
      <div className="container-page">
        <Heading align="center" eyebrow={t("how.eyebrow")} title={t("how.title")} em={t("how.title.em")} sub={t("how.sub")} />

        <div className="relative mt-16">
          {/* connecting ledger line (desktop) */}
          <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-border md:block" aria-hidden />
          <ol className="grid gap-10 md:grid-cols-5 md:gap-5">
            {HOW_STEPS.map((s, i) => (
              <motion.li
                key={s.k}
                {...reveal}
                transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
                className="group relative flex flex-col items-start text-left"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-lg border border-border bg-card text-primary shadow-[var(--shadow-sm)] transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <s.icon className="h-5 w-5" />
                </div>
                <span className="mt-5 font-mono text-[11px] font-medium text-primary">{`0${i + 1}`}</span>
                <h3 className="mt-1 font-display text-base font-bold">{t(`how.${s.k}.t`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`how.${s.k}.d`)}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- Criteria */

const CRITERIA = [
  { icon: TrendingUp, k: "c1" },
  { icon: HeartHandshake, k: "c2" },
  { icon: Rocket, k: "c3" },
  { icon: Coins, k: "c4" },
];

export function Criteria() {
  const { t } = useLocale();
  return (
    <section id="criteria" className="py-24 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Heading
          className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start"
          eyebrow={t("crit.eyebrow")}
          title={t("crit.title")}
          em={t("crit.title.em")}
          sub={t("crit.sub")}
        />

        <div className="lg:col-span-7">
          <div className="border-t border-border">
            {CRITERIA.map((c, i) => (
              <motion.div
                key={c.k}
                {...reveal}
                transition={{ duration: 0.5, ease: EASE, delay: i * 0.06 }}
                className="group flex items-start gap-5 border-b border-border py-7"
              >
                <span className="mt-1 font-mono text-[12px] text-primary">{`0${i + 1}`}</span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                  <c.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">{t(`crit.${c.k}.t`)}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(`crit.${c.k}.d`)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- Assurance / safety */

const SAFE = [
  { icon: FileSignature, k: "c1" },
  { icon: Lock, k: "c2" },
  { icon: ReceiptText, k: "c3" },
  { icon: KeyRound, k: "c4" },
];

export function Assurance() {
  const { t } = useLocale();
  return (
    <section id="safety" className="bg-background-alt py-24 sm:py-28">
      <div className="container-page">
        <Heading align="center" eyebrow={t("safe.eyebrow")} title={t("safe.title")} em={t("safe.title.em")} sub={t("safe.sub")} />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SAFE.map((s, i) => (
            <motion.div
              key={s.k}
              {...reveal}
              transition={{ duration: 0.5, ease: EASE, delay: i * 0.07 }}
              className="group flex flex-col rounded-xl border border-border bg-card p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-md)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-base font-bold">{t(`safe.${s.k}.t`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`safe.${s.k}.d`)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Testimonials */

const TESTIMONIALS = [
  { q: "tst.q1", name: "Sofie Lund", role: "Café Nord · Aarhus", cc: "DK", initials: "SL" },
  { q: "tst.q2", name: "Markus Hansen", role: "Loop Studio · Oslo", cc: "NO", initials: "MH" },
  { q: "tst.q3", name: "Astrid Karlsson", role: "Vävd · Stockholm", cc: "SE", initials: "AK" },
];

export function Testimonials() {
  const { t } = useLocale();
  return (
    <section id="founders" className="container-page py-24 sm:py-28">
      <Heading eyebrow={t("tst.eyebrow")} title={t("tst.title")} em={t("tst.title.em")} />

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((tst, i) => (
          <motion.figure
            key={tst.name}
            {...reveal}
            transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
            className="flex flex-col rounded-xl border border-border bg-card p-7"
          >
            <div className="flex items-center justify-between">
              <StarRating />
              <Quote className="h-7 w-7 text-primary/25" aria-hidden />
            </div>
            <blockquote className="mt-5 flex-1 text-pretty leading-relaxed text-foreground">
              {t(tst.q)}
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-mono text-[11px] font-semibold text-primary" aria-hidden>
                {tst.initials}
              </span>
              <div>
                <div className="text-sm font-semibold text-foreground">{tst.name}</div>
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                  {tst.cc} · {tst.role}
                </div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------- About */

const ABOUT_STATS = [1, 2, 3];

export function About() {
  const { t } = useLocale();
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="container-page grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
        <motion.div {...reveal}>
          <span className="eyebrow">{t("about.eyebrow")}</span>
          <h2 className="heading-display mt-5 text-[2.1rem] sm:text-4xl lg:text-[2.85rem]">
            {t("about.title")} <em>{t("about.title.em")}</em>
          </h2>
          <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">{t("about.body")}</p>
          <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.16em] text-primary">{t("about.sign")}</p>
        </motion.div>

        <motion.div {...reveal} transition={{ duration: 0.6, ease: EASE, delay: 0.1 }} className="rounded-xl border border-border bg-card">
          {ABOUT_STATS.map((i) => (
            <div key={i} className="flex items-baseline justify-between gap-6 border-b border-border px-7 py-7 last:border-b-0">
              <div className="stat-figure text-4xl text-foreground sm:text-5xl">{t(`about.stat${i}.n`)}</div>
              <div className="max-w-[10rem] text-right font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{t(`about.stat${i}.l`)}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ FAQ */

export function FAQ() {
  const { t } = useLocale();
  const items = [1, 2, 3, 4, 5];
  return (
    <section id="faq" className="bg-background-alt py-24 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div {...reveal} className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">{t("faq.eyebrow")}</span>
          <h2 className="heading-display mt-5 text-[2.1rem] sm:text-4xl">{t("faq.title")}</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t("faq.sub")}</p>
        </motion.div>

        <motion.div {...reveal} transition={{ duration: 0.6, ease: EASE, delay: 0.1 }} className="lg:col-span-8">
          <Accordion type="single" collapsible className="divide-y divide-border border-y border-border">
            {items.map((i) => (
              <AccordionItem key={i} value={`q${i}`} className="border-0 px-1">
                <AccordionTrigger className="cursor-pointer py-5 text-left text-base font-semibold hover:no-underline">
                  {t(`faq.q${i}`)}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">{t(`faq.a${i}`)}</AccordionContent>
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
    <section className="container-page py-24 sm:py-28">
      <motion.div {...reveal} className="panel-navy relative overflow-hidden rounded-2xl px-8 py-16 text-center sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.12]" aria-hidden />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="heading-display text-[2.1rem] text-[hsl(var(--navy-foreground))] sm:text-4xl lg:text-[2.85rem]">
            {t("cta.title")} <em className="text-[hsl(var(--primary-glow))]">{t("cta.title.em")}</em>
          </h2>
          <p className="mt-5 text-[hsl(var(--navy-foreground))]/75">{t("cta.sub")}</p>
          <Button
            asChild
            size="lg"
            className="mt-9 cursor-pointer bg-[hsl(var(--navy-foreground))] px-7 text-[hsl(var(--navy))] hover:bg-[hsl(var(--navy-foreground))]/90"
          >
            <Link to="/ansog">
              {t("cta.btn")} <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
          <p className="mt-6 flex items-center justify-center gap-2 font-mono text-[12px] tracking-tight text-[hsl(var(--navy-foreground))]/70">
            <Clock className="h-4 w-4 text-[hsl(var(--primary-glow))]" /> {t("hero.cta.note")}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
