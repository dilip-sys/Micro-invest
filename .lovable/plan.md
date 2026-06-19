
# Micro Invest — Rebrand & Application Platform

A full visual rebrand of the existing one-page site into a modern fintech experience, plus a real multi-step application flow with anonymous submissions and a private admin dashboard for reviewing them.

## Visual direction

Modern fintech — Stripe / Linear / Mercury inspired. Clean, data-forward, confident.

- **Brand**: keep Micro Invest green accent and Playfair "M·i" logo mark for brand recognition; everything else gets refreshed.
- **Typography**: Playfair Display kept for the logo and select editorial accents (hero eyebrow, big numbers). Body and UI move to a precise sans (Inter or Geist) for a fintech feel — replacing DM Sans.
- **Theme**: keep dark/light toggle. Tighter neutrals, more whitespace, subtle gradients and grid backgrounds, soft glassy cards, micro-interactions on hover.
- **Components**: redesigned buttons, inputs, cards, tags, progress indicators, navigation. Subtle motion (fade/translate on scroll).
- **Languages**: Danish stays the default, with the language switcher kept (NO / SE / EN as toggleable copy stubs).

## Marketing site (one page, redesigned)

Sections preserved from the current HTML, re-skinned and re-laid-out:

1. **Nav** — logo, section links, language dropdown, theme toggle, primary CTA "Start ansøgning".
2. **Hero** — bold headline with italic accent, sub-copy, primary + secondary CTA, subtle animated background.
3. **Trust strip** — short proof points (countries served, response time, etc.).
4. **How it works** — 3–4 step explainer cards.
5. **What we look for / criteria** — feature grid.
6. **About / philosophy** — editorial block ("menneskelige vilkår").
7. **FAQ** — accordion.
8. **Final CTA** — leading into the application form.
9. **Footer** — redesigned, same info architecture.

## Application flow (`/ansog`)

A multi-step form using the same step structure already in the current HTML (founder details, company, idea, funding, supporting documents). Anonymous — no login required.

- Step indicator with progress bar, back/next navigation, autosave to local storage so a refresh doesn't lose progress.
- Per-step inline validation with friendly error messages.
- File upload for pitch deck / supporting docs (stored in Lovable Cloud Storage).
- Final review screen, then submit.
- Success screen with reference number and confirmation that the team will follow up by email.

```text
Step 1  Step 2  Step 3  Step 4  Step 5    Review
  ●───────●───────●───────○───────○ ───────  ○
Founder  Company  Idea  Funding  Files
```

## Admin dashboard (`/admin`)

Private area for the Micro Invest team to review submissions.

- Email + password login (admin role enforced server-side via a separate `user_roles` table; never stored on a profile).
- **Inbox view**: sortable, filterable list of applications with status (New, Reviewing, Accepted, Rejected, Archived), country, funding amount, submitted date, founder name.
- **Detail view**: all submitted info, file downloads, internal notes timeline, status changer, assignee.
- Basic metrics on the dashboard home (count by status, this week vs last, by country).

## Confirmation emails

When an application is submitted, the founder gets an automatic confirmation email (branded, in Danish) with their reference number. Admins are not emailed per submission in v1 (they use the dashboard).

---

## Technical notes

- **Stack**: React + Vite + Tailwind + shadcn/ui (existing). Routes via react-router.
- **Backend**: Lovable Cloud (Supabase). Tables: `applications`, `application_files`, `application_notes`, `application_status_events`, `user_roles` (with `app_role` enum + `has_role()` security-definer function — roles never live on a profile).
- **Storage**: private bucket for application files; signed URLs for admin downloads.
- **RLS**:
  - `applications` insert: allowed for anon (the public form). Select/update: admins only via `has_role(auth.uid(),'admin')`.
  - `application_notes` / `status_events`: admins only.
  - `user_roles`: admin-managed; users can read their own row.
- **Validation**: zod schemas shared between form and submit handler; length/character limits on every field.
- **Email**: Lovable transactional email for the founder confirmation. Suppression and unsubscribe handled by the platform.
- **Theme tokens**: rewrite `index.css` HSL tokens for the new fintech palette; update `tailwind.config.ts` with the new font families. All colors via tokens — no hard-coded hex in components.
- **i18n**: lightweight in-app dictionary (DA default, plus EN/NO/SE stubs) so copy can be swapped without code changes later.

## Out of scope (v1)

- Applicant accounts / status tracking dashboard for founders (decided: anonymous submit).
- Payments, e-signing, term-sheet generation.
- Public investor portal.
- Full translation of all copy to NO/SE/EN — switcher works, copy starts in DA with EN as a second pass.
