import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, ClipboardList, Search, MessageCircle, FileSignature, Rocket,
  Sparkles, ShieldCheck, HeartHandshake, TrendingUp, Clock, Globe2, Coins,
  Check, X, Quote, Lock, ReceiptText, KeyRound, Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLocale } from "@/hooks/use-locale";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
} as const;

/* Small reusable avatar built from initials + a deterministic gradient — no external images. */
function Avatar({ initials, className = "" }: { initials: string; className?: string }) {
  return (
    <span
      className={`flex items-center justify-center rounded-full bg-gradient-accent text-[11px] font-semibold text-primary-foreground ring-2 ring-background ${className}`}
      aria-hidden
    >
      {initials}
    </span>
  );
}

/* ------------------------------------------------------------------ Hero */

export function Hero() {
  const { t } = useLocale();
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-hero" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />

      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Copy */}
          <motion.div {...fadeUp} className="text-center lg:col-span-6 lg:text-left">
            <span className="eyebrow">
              <Sparkles className="h-3 w-3" /> {t("hero.eyebrow")}
            </span>
            <h1 className="heading-display mt-5 text-5xl sm:text-6xl lg:text-[4.25rem]">
              {t("hero.title")} <em>{t("hero.title.em")}</em>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              {t("hero.sub")}
            </p>

            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:items-start lg:justify-start sm:justify-center">
              <Button asChild size="lg" className="w-full cursor-pointer rounded-xl px-6 shadow-glow sm:w-auto">
                <Link to="/ansog">{t("hero.cta.primary")} <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="ghost" size="lg" className="w-full cursor-pointer rounded-xl border border-border/60 sm:w-auto">
                <a href="#how">{t("hero.cta.secondary")}</a>
              </Button>
            </div>

            {/* Reassurance line */}
            <p className="mt-5 flex items-center justify-center gap-2 text-sm text-muted-foreground lg:justify-start">
              <ShieldCheck className="h-4 w-4 text-primary" /> {t("hero.cta.note")}
            </p>

            {/* Inline social proof */}
            <div className="mt-7 flex items-center justify-center gap-3 lg:justify-start">
              <div className="flex -space-x-2">
                {["SL", "MH", "AK", "EN"].map((i) => (
                  <Avatar key={i} initials={i} className="h-8 w-8" />
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-0.5 text-primary" aria-hidden>
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{t("hero.social")}</p>
              </div>
            </div>
          </motion.div>

          {/* Visual: a "live application" capital card */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative lg:col-span-6"
          >
            <div className="pointer-events-none absolute -inset-6 aurora blur-2xl" />
            <div className="relative mx-auto max-w-md">
              <div className="card-elevated overflow-hidden p-1.5 shadow-lg">
                <div className="rounded-2xl border border-border/60 bg-background/60 p-6 backdrop-blur-sm sm:p-7">
                  {/* card header */}
                  <div className="flex items-center justify-between">
                    <span className="chip">{t("hero.card.ref")} · #2287</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {t("hero.card.status")}
                    </span>
                  </div>

                  {/* amount */}
                  <div className="mt-6">
                    <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground">{t("hero.card.amount")}</div>
                    <div className="mt-1 font-display text-4xl font-bold sm:text-5xl">
                      45.000 <span className="text-2xl text-muted-foreground sm:text-3xl">kr.</span>
                    </div>
                  </div>

                  {/* mini timeline */}
                  <div className="mt-6 space-y-3 border-t border-border/60 pt-5">
                    {[t("hero.card.step1"), t("hero.card.step2"), t("hero.card.step3")].map((s) => (
                      <div key={s} className="flex items-center gap-3">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="text-sm text-foreground">{s}</span>
                      </div>
                    ))}
                  </div>

                  {/* applicant */}
                  <div className="mt-6 flex items-center gap-3 border-t border-border/60 pt-5">
                    <Avatar initials="SL" className="h-9 w-9" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Sofie Lund</div>
                      <div className="text-xs text-muted-foreground">Café Nord · Aarhus, DK</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* floating accent badge */}
              <div className="absolute -right-3 -top-3 hidden animate-float rounded-2xl border border-border/60 bg-surface px-4 py-3 shadow-md sm:block">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium text-foreground">{t("trust.t3")}</span>
                </div>
              </div>
              {/* floating "human review" badge */}
              <div className="absolute -bottom-3 -left-3 hidden rounded-2xl border border-border/60 bg-surface px-4 py-3 shadow-md sm:block">
                <div className="flex items-center gap-2">
                  <HeartHandshake className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium text-foreground">{t("trust.t2")}</span>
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

/* ------------------------------------------------------- Trust marquee */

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
    <div className="relative mt-20 border-y border-border/60 bg-background-alt/60 py-5">
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-12 pr-12">
          {loop.map((item, i) => (
            <div key={i} className="flex shrink-0 items-center gap-2.5 text-sm text-muted-foreground">
              <item.icon className="h-4 w-4 text-primary" />
              <span>{item.label}</span>
              <span className="ml-12 text-border" aria-hidden>·</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------- Proof band */

const PROOF = [1, 2, 3, 4];

export function ProofBand() {
  const { t } = useLocale();
  return (
    <section className="container-page py-16 sm:py-20">
      <motion.div
        {...fadeUp}
        className="panel-navy relative overflow-hidden rounded-3xl px-8 py-12 shadow-lg sm:px-12"
      >
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.15]" />
        <div className="relative grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
          {PROOF.map((i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="font-display text-4xl font-bold text-primary sm:text-5xl">{t(`proof.n${i}`)}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.16em] text-[hsl(var(--navy-foreground))]/70">
                {t(`proof.l${i}`)}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------- Why us */

const WHY_ROWS = [1, 2, 3, 4];

export function WhyUs() {
  const { t } = useLocale();
  return (
    <section id="why" className="container-page py-24 sm:py-28">
      <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">{t("why.eyebrow")}</span>
        <h2 className="heading-display mt-4 text-4xl sm:text-5xl">
          {t("why.title")} <em>{t("why.title.em")}</em>
        </h2>
        <p className="mt-4 text-muted-foreground">{t("why.sub")}</p>
      </motion.div>

      <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
        {/* Them */}
        <div className="rounded-3xl border border-border/70 bg-background-alt/60 p-7 sm:p-8">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{t("why.them")}</div>
          <ul className="mt-6 space-y-4">
            {WHY_ROWS.map((i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <X className="h-3 w-3" />
                </span>
                <span className="line-through decoration-border">{t(`why.row${i}.them`)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Us */}
        <div className="relative rounded-3xl border border-primary/30 bg-surface p-7 shadow-glow sm:p-8">
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-semibold text-foreground">Micro Invest</span>
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
              {t("why.us")}
            </span>
          </div>
          <ul className="mt-6 space-y-4">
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

/* --------------------------------------------------------- How it works */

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
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">{t("how.eyebrow")}</span>
          <h2 className="heading-display mt-4 text-4xl sm:text-5xl">
            {t("how.title")} <em>{t("how.title.em")}</em>
          </h2>
          <p className="mt-4 text-muted-foreground">{t("how.sub")}</p>
        </motion.div>

        <div className="relative mt-16">
          {/* connecting line (desktop) */}
          <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block" />
          <div className="grid gap-8 md:grid-cols-5 md:gap-4">
            {HOW_STEPS.map((s, i) => (
              <motion.div
                key={s.k}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-border/70 bg-surface text-primary shadow-sm transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <s.icon className="h-5 w-5" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary font-mono text-[10px] font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{t(`how.${s.k}.t`)}</h3>
                <p className="mt-2 max-w-[15rem] text-sm leading-relaxed text-muted-foreground">{t(`how.${s.k}.d`)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Criteria */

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
        <motion.div {...fadeUp} className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">{t("crit.eyebrow")}</span>
          <h2 className="heading-display mt-4 text-4xl sm:text-5xl">
            {t("crit.title")} <em>{t("crit.title.em")}</em>
          </h2>
          <p className="mt-5 max-w-md text-muted-foreground">{t("crit.sub")}</p>
        </motion.div>

        <div className="lg:col-span-7">
          <div className="divide-y divide-border/70 border-y border-border/70">
            {CRITERIA.map((c, i) => (
              <motion.div
                key={c.k}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group flex items-start gap-5 py-6"
              >
                <span className="mt-0.5 font-mono text-sm text-muted-foreground">0{i + 1}</span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                  <c.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">{t(`crit.${c.k}.t`)}</h3>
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

/* ---------------------------------------------------- Assurance / safety */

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
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <span className="eyebrow"><ShieldCheck className="h-3 w-3" /> {t("safe.eyebrow")}</span>
          <h2 className="heading-display mt-4 text-4xl sm:text-5xl">
            {t("safe.title")} <em>{t("safe.title.em")}</em>
          </h2>
          <p className="mt-4 text-muted-foreground">{t("safe.sub")}</p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SAFE.map((s, i) => (
            <motion.div
              key={s.k}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="card-elevated group flex flex-col p-7 transition-shadow duration-200 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">{t(`safe.${s.k}.t`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`safe.${s.k}.d`)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- Testimonials */

const TESTIMONIALS = [
  { q: "tst.q1", name: "Sofie Lund", role: "Café Nord · Aarhus", flag: "🇩🇰", initials: "SL" },
  { q: "tst.q2", name: "Markus Hansen", role: "Loop Studio · Oslo", flag: "🇳🇴", initials: "MH" },
  { q: "tst.q3", name: "Astrid Karlsson", role: "Vävd · Stockholm", flag: "🇸🇪", initials: "AK" },
];

export function Testimonials() {
  const { t } = useLocale();
  return (
    <section id="founders" className="container-page py-24 sm:py-28">
      <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">{t("tst.eyebrow")}</span>
        <h2 className="heading-display mt-4 text-4xl sm:text-5xl">
          {t("tst.title")} <em>{t("tst.title.em")}</em>
        </h2>
      </motion.div>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((tst, i) => (
          <motion.figure
            key={tst.name}
            {...fadeUp}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="card-elevated flex flex-col p-7"
          >
            <div className="flex items-center gap-0.5 text-primary" aria-hidden>
              {[0, 1, 2, 3, 4].map((s) => <Star key={s} className="h-4 w-4 fill-current" />)}
            </div>
            <Quote className="mt-4 h-7 w-7 text-primary/30" />
            <blockquote className="mt-3 flex-1 text-balance text-[15px] leading-relaxed text-foreground">
              {t(tst.q)}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-border/60 pt-5">
              <Avatar initials={tst.initials} className="h-10 w-10" />
              <div>
                <div className="text-sm font-medium text-foreground">{tst.name}</div>
                <div className="text-xs text-muted-foreground">
                  <span aria-hidden>{tst.flag}</span> {tst.role}
                </div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- About */

export function About() {
  const { t } = useLocale();
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="container-page grid gap-12 md:grid-cols-2 md:gap-16 md:items-center">
        <motion.div {...fadeUp}>
          <span className="eyebrow">{t("about.eyebrow")}</span>
          <h2 className="heading-display mt-4 text-4xl sm:text-5xl">
            {t("about.title")} <em>{t("about.title.em")}</em>
          </h2>
          <p className="mt-6 text-balance leading-relaxed text-muted-foreground">{t("about.body")}</p>
          <p className="mt-5 font-display text-lg italic text-foreground">{t("about.sign")}</p>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="card-elevated divide-y divide-border/70 p-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-baseline justify-between gap-6 px-6 py-6">
              <div className="font-display text-4xl font-bold gradient-text sm:text-5xl">{t(`about.stat${i}.n`)}</div>
              <div className="max-w-[10rem] text-right text-xs uppercase tracking-[0.14em] text-muted-foreground">{t(`about.stat${i}.l`)}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ FAQ */

export function FAQ() {
  const { t } = useLocale();
  const items = [1, 2, 3, 4, 5];
  return (
    <section id="faq" className="bg-background-alt py-24 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div {...fadeUp} className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">{t("faq.eyebrow")}</span>
          <h2 className="heading-display mt-4 text-4xl sm:text-5xl">{t("faq.title")}</h2>
          <p className="mt-4 text-sm text-muted-foreground">{t("faq.sub")}</p>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="lg:col-span-8">
          <Accordion type="single" collapsible className="space-y-3">
            {items.map((i) => (
              <AccordionItem key={i} value={`q${i}`} className="card-elevated overflow-hidden border px-5">
                <AccordionTrigger className="cursor-pointer text-left text-base font-medium hover:no-underline">{t(`faq.q${i}`)}</AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{t(`faq.a${i}`)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- FinalCTA */

export function FinalCTA() {
  const { t } = useLocale();
  return (
    <section className="container-page py-24 sm:py-28">
      <motion.div {...fadeUp} className="panel-navy relative overflow-hidden rounded-3xl p-12 text-center shadow-lg sm:p-20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-hero opacity-80" />
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18]" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="heading-display text-4xl text-[hsl(var(--navy-foreground))] sm:text-5xl">
            {t("cta.title")} <em>{t("cta.title.em")}</em>
          </h2>
          <p className="mt-4 text-[hsl(var(--navy-foreground))]/75">{t("cta.sub")}</p>
          <Button asChild size="lg" className="mt-8 cursor-pointer rounded-xl px-7 shadow-glow">
            <Link to="/ansog">{t("cta.btn")} <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
          </Button>
          <p className="mt-5 flex items-center justify-center gap-2 text-sm text-[hsl(var(--navy-foreground))]/70">
            <Clock className="h-4 w-4 text-primary" /> {t("hero.cta.note")}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
