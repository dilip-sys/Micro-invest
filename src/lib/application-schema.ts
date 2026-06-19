import { z } from "zod";

export const COUNTRIES = ["dk", "no", "se"] as const;
export const STAGES = ["startup", "aktiv"] as const;
export const NEEDS = ["hjemmeside", "marketing", "strategi", "kun_oekonomi"] as const;
export const OWNERSHIP = ["medejer", "kun_kapital"] as const;
export const PRESET_AMOUNTS = [1000, 5000, 10000, 25000, 50000, 100000] as const;

export const applicationSchema = z.object({
  full_name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(4).max(40),
  country: z.enum(COUNTRIES),
  company_name: z.string().trim().min(1).max(200),
  cvr: z.string().trim().max(40).optional().or(z.literal("")),
  company_stage: z.enum(STAGES),
  description: z.string().trim().min(10).max(5000),
  needs: z.array(z.enum(NEEDS)).min(1),
  ownership_pref: z.enum(OWNERSHIP),
  amount_requested: z.number().int().min(100).max(10_000_000),
  repayment_plan: z.string().trim().min(5).max(5000),
  terms_accepted: z.literal(true),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

export const emptyApplication: Partial<ApplicationInput> = {
  full_name: "",
  email: "",
  phone: "",
  country: undefined,
  company_name: "",
  cvr: "",
  company_stage: undefined,
  description: "",
  needs: [],
  ownership_pref: undefined,
  amount_requested: undefined,
  repayment_plan: "",
  terms_accepted: false as unknown as true,
};
