
-- 1. set search_path on tg_set_updated_at
CREATE OR REPLACE FUNCTION public.tg_set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;

-- 2. Restrict execute on security definer functions
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_staff(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_staff(uuid) TO authenticated;

-- 3. Replace overly-permissive insert policies with shape constraints
DROP POLICY "Anyone can submit application" ON public.applications;
CREATE POLICY "Anyone can submit application" ON public.applications
FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'new'
  AND char_length(full_name) BETWEEN 1 AND 200
  AND char_length(email) BETWEEN 3 AND 255
  AND email LIKE '%_@_%.__%'
  AND char_length(phone) BETWEEN 4 AND 40
  AND country IN ('dk','no','se')
  AND char_length(company_name) BETWEEN 1 AND 200
  AND company_stage IN ('startup','aktiv')
  AND char_length(description) BETWEEN 10 AND 5000
  AND ownership_pref IN ('medejer','kun_kapital')
  AND amount_requested BETWEEN 100 AND 10000000
  AND char_length(repayment_plan) BETWEEN 5 AND 5000
  AND terms_accepted = true
);

DROP POLICY "Anyone can attach files" ON public.application_files;
CREATE POLICY "Anyone can attach files" ON public.application_files
FOR INSERT TO anon, authenticated
WITH CHECK (
  kind IN ('business_plan','budget','other')
  AND char_length(file_name) BETWEEN 1 AND 255
  AND char_length(storage_path) BETWEEN 1 AND 500
  AND (size_bytes IS NULL OR size_bytes <= 10485760)
);
