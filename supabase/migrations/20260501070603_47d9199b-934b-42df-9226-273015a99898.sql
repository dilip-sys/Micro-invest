
-- Roles enum + table
CREATE TYPE public.app_role AS ENUM ('admin', 'reviewer');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE OR REPLACE FUNCTION public.is_staff(_user_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role IN ('admin','reviewer')
  )
$$;

CREATE POLICY "Users read own roles" ON public.user_roles
FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Admins read all roles" ON public.user_roles
FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins manage roles" ON public.user_roles
FOR ALL TO authenticated
USING (public.has_role(auth.uid(),'admin'))
WITH CHECK (public.has_role(auth.uid(),'admin'));

-- Status enum
CREATE TYPE public.application_status AS ENUM ('new','reviewing','accepted','rejected','archived');

-- Applications
CREATE TABLE public.applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference TEXT NOT NULL UNIQUE DEFAULT ('MI-' || upper(substring(replace(gen_random_uuid()::text,'-','') from 1 for 8))),
  status public.application_status NOT NULL DEFAULT 'new',
  -- Founder
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  country TEXT NOT NULL,
  -- Company
  company_name TEXT NOT NULL,
  cvr TEXT,
  company_stage TEXT NOT NULL,             -- startup | aktiv
  description TEXT NOT NULL,
  -- Needs
  needs TEXT[] NOT NULL DEFAULT '{}',      -- hjemmeside, marketing, strategi, kun_oekonomi
  ownership_pref TEXT NOT NULL,            -- medejer | kun_kapital
  -- Funding
  amount_requested INTEGER NOT NULL,
  repayment_plan TEXT NOT NULL,
  terms_accepted BOOLEAN NOT NULL DEFAULT false,
  -- Locale of submission
  locale TEXT NOT NULL DEFAULT 'da',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit application" ON public.applications
FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Staff read applications" ON public.applications
FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));

CREATE POLICY "Staff update applications" ON public.applications
FOR UPDATE TO authenticated USING (public.is_staff(auth.uid()));

-- Files
CREATE TABLE public.application_files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,                       -- business_plan | budget | other
  storage_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  size_bytes BIGINT,
  mime_type TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.application_files ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can attach files" ON public.application_files
FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Staff read files" ON public.application_files
FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));

-- Notes
CREATE TABLE public.application_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
  author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.application_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff read notes" ON public.application_notes
FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Staff insert notes" ON public.application_notes
FOR INSERT TO authenticated WITH CHECK (public.is_staff(auth.uid()) AND author_id = auth.uid());
CREATE POLICY "Authors delete own notes" ON public.application_notes
FOR DELETE TO authenticated USING (author_id = auth.uid());

-- Status events
CREATE TABLE public.application_status_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
  from_status public.application_status,
  to_status public.application_status NOT NULL,
  changed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.application_status_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff read status events" ON public.application_status_events
FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Staff insert status events" ON public.application_status_events
FOR INSERT TO authenticated WITH CHECK (public.is_staff(auth.uid()));

-- updated_at trigger
CREATE OR REPLACE FUNCTION public.tg_set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;

CREATE TRIGGER applications_set_updated_at
BEFORE UPDATE ON public.applications
FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- Storage bucket (private)
INSERT INTO storage.buckets (id, name, public)
VALUES ('application-files','application-files', false);

CREATE POLICY "Anyone can upload application files"
ON storage.objects FOR INSERT TO anon, authenticated
WITH CHECK (bucket_id = 'application-files');

CREATE POLICY "Staff read application files"
ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'application-files' AND public.is_staff(auth.uid()));
