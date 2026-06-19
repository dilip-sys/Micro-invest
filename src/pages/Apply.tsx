import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { StepProgress } from "@/components/form/StepProgress";
import { UploadZone } from "@/components/form/UploadZone";
import { useLocale } from "@/hooks/use-locale";
import { applicationSchema, NEEDS, OWNERSHIP, PRESET_AMOUNTS, STAGES, COUNTRIES, type ApplicationInput, emptyApplication } from "@/lib/application-schema";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "mi.apply.v1";

type FormState = Partial<ApplicationInput> & { custom_amount?: string };

function loadDraft(): FormState {
  if (typeof window === "undefined") return { ...emptyApplication };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...emptyApplication, ...JSON.parse(raw) };
  } catch {}
  return { ...emptyApplication };
}

const STEP_KEYS = ["s1", "s2", "s3", "s4", "s5", "s6"] as const;

export default function Apply() {
  const { t, locale } = useLocale();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(loadDraft);
  const [businessPlan, setBusinessPlan] = useState<File | null>(null);
  const [budget, setBudget] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{ reference: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const { terms_accepted, ...rest } = data;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
  }, [data]);

  const stepLabels = useMemo(() => STEP_KEYS.map((k) => t(`form.${k}.title`)), [t]);
  const update = (patch: Partial<FormState>) => setData((d) => ({ ...d, ...patch }));

  const validateStep = (i: number): boolean => {
    const e: Record<string, string> = {};
    const req = (k: string, v: unknown) => { if (!v || (typeof v === "string" && !v.trim())) e[k] = t("err.required"); };

    if (i === 0) {
      req("full_name", data.full_name);
      if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) e.email = t("err.email");
      else req("email", data.email);
      req("phone", data.phone);
      req("country", data.country);
    }
    if (i === 1) {
      req("company_name", data.company_name);
      req("company_stage", data.company_stage);
      if (!data.description || data.description.trim().length < 10) e.description = t("err.tooshort");
    }
    if (i === 2) {
      if (!data.needs || data.needs.length === 0) e.needs = t("err.required");
    }
    if (i === 3) {
      req("ownership_pref", data.ownership_pref);
    }
    if (i === 4) {
      const amt = data.amount_requested ?? Number(data.custom_amount);
      if (!amt || amt < 100 || amt > 10_000_000) e.amount_requested = t("err.amount");
      if (!data.repayment_plan || data.repayment_plan.trim().length < 5) e.repayment_plan = t("err.tooshort");
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(STEP_KEYS.length - 1, s + 1));
  };
  const back = () => setStep((s) => Math.max(0, s - 1));

  const submit = async () => {
    if (!data.terms_accepted) { setErrors({ terms_accepted: t("err.terms") }); return; }
    const amount = data.amount_requested ?? Number(data.custom_amount);
    const parsed = applicationSchema.safeParse({ ...data, amount_requested: amount });
    if (!parsed.success) {
      const e: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { e[i.path.join(".")] = i.message; });
      setErrors(e);
      toast({ title: t("err.submit"), variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
      const { data: inserted, error } = await supabase
        .from("applications")
        .insert({ ...parsed.data, locale })
        .select("id, reference")
        .single();
      if (error) throw error;

      // Upload files
      const files: Array<{ kind: string; file: File }> = [];
      if (businessPlan) files.push({ kind: "business_plan", file: businessPlan });
      if (budget) files.push({ kind: "budget", file: budget });

      for (const { kind, file } of files) {
        const path = `${inserted.id}/${kind}-${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
        const { error: upErr } = await supabase.storage.from("application-files").upload(path, file, { contentType: file.type });
        if (upErr) { console.error(upErr); continue; }
        await supabase.from("application_files").insert({
          application_id: inserted.id,
          kind,
          storage_path: path,
          file_name: file.name,
          size_bytes: file.size,
          mime_type: file.type,
        });
      }

      localStorage.removeItem(STORAGE_KEY);
      setSubmitted({ reference: inserted.reference });

      // Fire-and-forget confirmation email
      supabase.functions.invoke("send-transactional-email", {
        body: {
          templateName: "application-received",
          recipientEmail: parsed.data.email,
          idempotencyKey: `app-confirm-${inserted.id}`,
          templateData: { name: parsed.data.full_name, reference: inserted.reference },
        },
      }).catch(() => { /* non-blocking */ });
    } catch (err) {
      console.error(err);
      toast({ title: t("err.submit"), variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <>
        <Navbar />
        <main className="container-page flex min-h-[80vh] items-center justify-center py-32">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card-elevated max-w-lg p-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Check className="h-6 w-6" />
            </div>
            <h1 className="heading-display mt-6 text-3xl">{t("form.success.title")}</h1>
            <p className="mt-3 text-muted-foreground">{t("form.success.body")}</p>
            <div className="mt-4 inline-block rounded-lg border border-primary/30 bg-primary/10 px-4 py-2 font-mono text-sm text-primary">
              {submitted.reference}
            </div>
            <div className="mt-8">
              <Button asChild variant="ghost" className="rounded-xl">
                <Link to="/">{t("form.success.cta")}</Link>
              </Button>
            </div>
          </motion.div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="container-page py-24 sm:py-32">
        <div className="mx-auto max-w-4xl">
          <header className="mb-10 text-center">
            <span className="eyebrow">{t("form.step.of", { n: step + 1, total: STEP_KEYS.length })}</span>
            <h1 className="heading-display mt-3 text-4xl sm:text-5xl">{t("form.title")}</h1>
            <p className="mt-3 text-muted-foreground">{t("form.sub")}</p>
          </header>

          <div className="card-elevated p-6 sm:p-10">
            <StepProgress steps={stepLabels} current={step} />

            <div className="mt-8">
              <h2 className="font-display text-2xl font-semibold">{t(`form.${STEP_KEYS[step]}.title`)}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{t(`form.${STEP_KEYS[step]}.desc`)}</p>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.2 }}
                className="mt-6 space-y-5"
              >
                {step === 0 && <Step1 data={data} update={update} errors={errors} t={t} />}
                {step === 1 && <Step2 data={data} update={update} errors={errors} t={t} />}
                {step === 2 && <Step3 data={data} update={update} errors={errors} t={t} />}
                {step === 3 && <Step4 data={data} update={update} errors={errors} t={t} />}
                {step === 4 && <Step5 data={data} update={update} errors={errors} t={t} />}
                {step === 5 && (
                  <Step6
                    data={data}
                    update={update}
                    errors={errors}
                    t={t}
                    businessPlan={businessPlan}
                    setBusinessPlan={setBusinessPlan}
                    budget={budget}
                    setBudget={setBudget}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-between gap-3">
              <Button type="button" variant="ghost" onClick={back} disabled={step === 0} className="rounded-xl">
                <ArrowLeft className="mr-1.5 h-4 w-4" /> {t("form.back")}
              </Button>
              {step < STEP_KEYS.length - 1 ? (
                <Button type="button" onClick={next} className="rounded-xl shadow-glow">
                  {t("form.next")} <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              ) : (
                <Button type="button" onClick={submit} disabled={submitting} className="rounded-xl shadow-glow">
                  {submitting ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : null}
                  {t("form.submit")}
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

type StepProps = {
  data: FormState;
  update: (p: Partial<FormState>) => void;
  errors: Record<string, string>;
  t: (k: string, v?: Record<string, string | number>) => string;
};

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function Step1({ data, update, errors, t }: StepProps) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("f.fullname")} error={errors.full_name}>
          <Input value={data.full_name ?? ""} onChange={(e) => update({ full_name: e.target.value })} placeholder={t("f.fullname.ph")} />
        </Field>
        <Field label={t("f.phone")} error={errors.phone}>
          <Input type="tel" value={data.phone ?? ""} onChange={(e) => update({ phone: e.target.value })} placeholder={t("f.phone.ph")} />
        </Field>
      </div>
      <Field label={t("f.email")} error={errors.email}>
        <Input type="email" value={data.email ?? ""} onChange={(e) => update({ email: e.target.value })} placeholder={t("f.email.ph")} />
      </Field>
      <Field label={t("f.country")} error={errors.country}>
        <Select value={data.country} onValueChange={(v) => update({ country: v as typeof COUNTRIES[number] })}>
          <SelectTrigger><SelectValue placeholder={t("f.country.ph")} /></SelectTrigger>
          <SelectContent>
            {COUNTRIES.map((c) => <SelectItem key={c} value={c}>{t(`f.country.${c}`)}</SelectItem>)}
          </SelectContent>
        </Select>
      </Field>
    </>
  );
}

function Step2({ data, update, errors, t }: StepProps) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("f.company")} error={errors.company_name}>
          <Input value={data.company_name ?? ""} onChange={(e) => update({ company_name: e.target.value })} placeholder={t("f.company.ph")} />
        </Field>
        <Field label={t("f.cvr")}>
          <Input value={data.cvr ?? ""} onChange={(e) => update({ cvr: e.target.value })} placeholder={t("f.cvr.ph")} />
        </Field>
      </div>
      <Field label={t("f.stage")} error={errors.company_stage}>
        <RadioGroup value={data.company_stage} onValueChange={(v) => update({ company_stage: v as typeof STAGES[number] })} className="grid grid-cols-2 gap-3">
          {STAGES.map((s) => (
            <label key={s} className={cn("cursor-pointer rounded-xl border p-4 transition hover:border-primary/40", data.company_stage === s && "border-primary bg-primary/5 shadow-glow")}>
              <RadioGroupItem value={s} className="sr-only" />
              <div className="font-medium">{t(`f.stage.${s}`)}</div>
              <div className="mt-1 text-xs text-muted-foreground">{t(`f.stage.${s}.sub`)}</div>
            </label>
          ))}
        </RadioGroup>
      </Field>
      <Field label={t("f.desc")} error={errors.description}>
        <Textarea rows={6} value={data.description ?? ""} onChange={(e) => update({ description: e.target.value })} placeholder={t("f.desc.ph")} />
      </Field>
    </>
  );
}

function Step3({ data, update, errors, t }: StepProps) {
  const toggle = (k: typeof NEEDS[number]) => {
    const set = new Set(data.needs ?? []);
    if (k === "kun_oekonomi") {
      if (set.has("kun_oekonomi")) set.delete("kun_oekonomi");
      else { set.clear(); set.add("kun_oekonomi"); }
    } else {
      set.delete("kun_oekonomi");
      set.has(k) ? set.delete(k) : set.add(k);
    }
    update({ needs: Array.from(set) as typeof NEEDS[number][] });
  };
  return (
    <Field label={t("f.needs")} error={errors.needs}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {NEEDS.map((n) => {
          const active = data.needs?.includes(n);
          return (
            <button
              type="button"
              key={n}
              onClick={() => toggle(n)}
              className={cn(
                "rounded-xl border p-4 text-left text-sm transition hover:border-primary/40",
                active && "border-primary bg-primary/5 shadow-glow"
              )}
            >
              <div className={cn("flex h-7 w-7 items-center justify-center rounded-md border", active ? "border-primary bg-primary text-primary-foreground" : "border-border")}>
                {active && <Check className="h-3.5 w-3.5" />}
              </div>
              <div className="mt-3 font-medium">{t(`f.needs.${n === "hjemmeside" ? "web" : n === "marketing" ? "mkt" : n === "strategi" ? "strat" : "money"}`)}</div>
            </button>
          );
        })}
      </div>
    </Field>
  );
}

function Step4({ data, update, errors, t }: StepProps) {
  return (
    <Field label={t("f.ownership")} error={errors.ownership_pref}>
      <RadioGroup value={data.ownership_pref} onValueChange={(v) => update({ ownership_pref: v as typeof OWNERSHIP[number] })} className="grid gap-3 sm:grid-cols-2">
        {OWNERSHIP.map((o) => (
          <label key={o} className={cn("cursor-pointer rounded-xl border p-5 transition hover:border-primary/40", data.ownership_pref === o && "border-primary bg-primary/5 shadow-glow")}>
            <RadioGroupItem value={o} className="sr-only" />
            <div className="font-medium">{t(`f.ownership.${o === "medejer" ? "medejer" : "kun"}`)}</div>
            <div className="mt-1 text-xs text-muted-foreground">{t(`f.ownership.${o === "medejer" ? "medejer" : "kun"}.sub`)}</div>
          </label>
        ))}
      </RadioGroup>
    </Field>
  );
}

function Step5({ data, update, errors, t }: StepProps) {
  return (
    <>
      <Field label={t("f.amount")} error={errors.amount_requested}>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {PRESET_AMOUNTS.map((amt) => {
            const active = data.amount_requested === amt;
            return (
              <button
                key={amt}
                type="button"
                onClick={() => update({ amount_requested: amt, custom_amount: "" })}
                className={cn("rounded-xl border px-3 py-3 text-sm font-medium transition hover:border-primary/40", active && "border-primary bg-primary/5 text-primary shadow-glow")}
              >
                {amt.toLocaleString("da-DK")}
              </button>
            );
          })}
        </div>
        <div className="mt-3">
          <Input
            type="number"
            inputMode="numeric"
            placeholder={t("f.amount.custom")}
            value={data.custom_amount ?? ""}
            onChange={(e) => update({ custom_amount: e.target.value, amount_requested: e.target.value ? Number(e.target.value) : undefined })}
          />
        </div>
      </Field>
      <Field label={t("f.repay")} error={errors.repayment_plan}>
        <Textarea rows={6} value={data.repayment_plan ?? ""} onChange={(e) => update({ repayment_plan: e.target.value })} placeholder={t("f.repay.ph")} />
      </Field>
    </>
  );
}

function Step6({ data, update, errors, t, businessPlan, setBusinessPlan, budget, setBudget }: StepProps & {
  businessPlan: File | null; setBusinessPlan: (f: File | null) => void;
  budget: File | null; setBudget: (f: File | null) => void;
}) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <UploadZone label={t("f.upload.plan")} sub={t("f.upload.drop")} accept=".pdf,.doc,.docx" value={businessPlan} onChange={setBusinessPlan} />
        <UploadZone label={t("f.upload.budget")} sub={t("f.upload.drop")} accept=".pdf,.xls,.xlsx,.csv" value={budget} onChange={setBudget} />
      </div>
      <div className="rounded-xl border border-border/60 bg-muted/30 p-4">
        <label className="flex items-start gap-3 text-sm">
          <Checkbox
            checked={!!data.terms_accepted}
            onCheckedChange={(v) => update({ terms_accepted: (v === true) as true })}
            className="mt-0.5"
          />
          <span className="text-muted-foreground">{t("f.terms")}</span>
        </label>
        {errors.terms_accepted && <p className="mt-2 text-xs text-destructive">{errors.terms_accepted}</p>}
      </div>
    </>
  );
}
