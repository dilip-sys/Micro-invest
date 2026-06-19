import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ClipboardList, Search, MessageCircle, FileSignature, Rocket, Sparkles, ShieldCheck, HeartHandshake, TrendingUp, Clock, Globe2, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLocale } from "@/hooks/use-locale";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
} as const;

export function Hero() {
  const { t } = useLocale();
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-gradient-hero" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div className="container-page relative">
        <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">
            <Sparkles className="h-3 w-3" /> {t("hero.eyebrow")}
          </span>
          <h1 className="heading-display mt-5 text-5xl sm:text-6xl md:text-7xl">
            {t("hero.title")} <em>{t("hero.title.em")}</em>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("hero.sub")}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-xl px-6 shadow-glow">
              <Link to="/ansog">{t("hero.cta.primary")} <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="ghost" size="lg" className="rounded-xl border border-border/60">
              <a href="#how">{t("hero.cta.secondary")}</a>
            </Button>
          </div>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }} className="mx-auto mt-20 max-w-5xl">
          <div className="card-elevated relative overflow-hidden p-2 shadow-lg">
            <div className="rounded-xl border border-border/60 bg-background/50 p-8 sm:p-12">
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                {[
                  { icon: Clock, label: t("trust.t1") },
                  { icon: HeartHandshake, label: t("trust.t2") },
                  { icon: ShieldCheck, label: t("trust.t3") },
                  { icon: Globe2, label: t("trust.t4") },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 text-center">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <item.icon className="h-4 w-4" />
                    </div>
                    <span className="text-sm text-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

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
    <section id="how" className="container-page py-28">
      <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">{t("how.eyebrow")}</span>
        <h2 className="heading-display mt-4 text-4xl sm:text-5xl">
          {t("how.title")} <em>{t("how.title.em")}</em>
        </h2>
        <p className="mt-4 text-muted-foreground">{t("how.sub")}</p>
      </motion.div>

      <div className="mt-16 grid gap-4 md:grid-cols-5">
        {HOW_STEPS.map((s, i) => (
          <motion.div
            key={s.k}
            {...fadeUp}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className="card-elevated group relative flex flex-col items-center p-6 text-center transition hover:-translate-y-0.5 hover:shadow-glow"
          >
            <div className="font-mono text-xs text-muted-foreground">0{i + 1}</div>
            <div className="mt-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
              <s.icon className="h-4 w-4" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold">{t(`how.${s.k}.t`)}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`how.${s.k}.d`)}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const CRITERIA = [
  { icon: TrendingUp, k: "c1" },
  { icon: HeartHandshake, k: "c2" },
  { icon: Rocket, k: "c3" },
  { icon: Coins, k: "c4" },
];

export function Criteria() {
  const { t } = useLocale();
  return (
    <section id="criteria" className="bg-background-alt py-28">
      <div className="container-page">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">{t("crit.eyebrow")}</span>
          <h2 className="heading-display mt-4 text-4xl sm:text-5xl">
            {t("crit.title")} <em>{t("crit.title.em")}</em>
          </h2>
          <p className="mt-4 text-muted-foreground">{t("crit.sub")}</p>
        </motion.div>
        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {CRITERIA.map((c, i) => (
            <motion.div key={c.k} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.07 }} className="card-elevated flex flex-col items-center p-6 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <c.icon className="h-4 w-4" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{t(`crit.${c.k}.t`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`crit.${c.k}.d`)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useLocale();
  return (
    <section id="about" className="container-page py-28">
      <div className="grid gap-12 md:grid-cols-2 md:gap-16 md:items-center">
        <motion.div {...fadeUp}>
          <span className="eyebrow">{t("about.eyebrow")}</span>
          <h2 className="heading-display mt-4 text-4xl sm:text-5xl">
            {t("about.title")} <em>{t("about.title.em")}</em>
          </h2>
          <p className="mt-6 text-balance text-muted-foreground leading-relaxed">{t("about.body")}</p>
        </motion.div>
        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="grid grid-cols-3 gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card-elevated p-6 text-center">
              <div className="font-display text-3xl font-bold gradient-text">{t(`about.stat${i}.n`)}</div>
              <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{t(`about.stat${i}.l`)}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function FAQ() {
  const { t } = useLocale();
  const items = [1, 2, 3, 4, 5];
  return (
    <section id="faq" className="bg-background-alt py-28">
      <div className="container-page">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">{t("faq.eyebrow")}</span>
          <h2 className="heading-display mt-4 text-4xl sm:text-5xl">{t("faq.title")}</h2>
        </motion.div>
        <div className="mx-auto mt-12 max-w-2xl">
          <Accordion type="single" collapsible className="space-y-3">
            {items.map((i) => (
              <AccordionItem key={i} value={`q${i}`} className="card-elevated overflow-hidden border px-5">
                <AccordionTrigger className="text-left text-base font-medium hover:no-underline">{t(`faq.q${i}`)}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{t(`faq.a${i}`)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  const { t } = useLocale();
  return (
    <section className="container-page py-28">
      <motion.div {...fadeUp} className="card-elevated relative overflow-hidden p-12 text-center sm:p-16">
        <div className="pointer-events-none absolute inset-0 bg-gradient-hero opacity-80" />
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="heading-display text-4xl sm:text-5xl">
            {t("cta.title")} <em>{t("cta.title.em")}</em>
          </h2>
          <p className="mt-4 text-muted-foreground">{t("cta.sub")}</p>
          <Button asChild size="lg" className="mt-8 rounded-xl px-7 shadow-glow">
            <Link to="/ansog">{t("cta.btn")} <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
