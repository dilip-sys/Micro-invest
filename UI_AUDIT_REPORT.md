# Micro Invest — UI Audit Report

**Date:** 2026-06-20
**Branch:** design3
**Scope:** Full application — public marketing site, multi-step application flow, admin console.
**Stack:** Vite + React 18 + React Router + Tailwind + shadcn/ui (Radix) + Supabase. 4 locales (DA/EN/NO/SE).

> No code has been changed. This document inventories issues per page and ends with a prioritized redesign plan.

---

## 0. System-level summary (applies across all pages)

**What's already good** — worth protecting in the redesign:
- Coherent token system (`index.css`): navy + heritage-gold palette, light/dark, shadow/gradient/radius tokens, sensible type stack (Playfair Display / Inter / JetBrains Mono).
- Locale switching correctly updates `document.documentElement.lang` (`use-locale.tsx:19`) and persists.
- Radix-based primitives (accordion, select, dialog) give free accessibility on the components that use them.
- `prefers-reduced-motion` is respected for marquee/float animations.
- Consistent vertical rhythm on most marketing sections (`py-24 sm:py-28`).

**Cross-cutting problems** (expanded per page below):

| # | Theme | Issue |
|---|-------|-------|
| S1 | **Trust / compliance** | Fabricated testimonials, stats ("200+ funded"), and a fake sample applicant ("Sofie Lund #2287"); dead Terms & Privacy links (`href="#"`); no CVR/registration number, no regulatory disclosure, no real address or privacy policy — serious for a firm collecting financial PII across DK/NO/SE under GDPR. |
| S2 | **Forms a11y** | No `<label htmlFor>` ↔ input `id` association anywhere (Apply, AdminLogin). Clicking labels doesn't focus fields; screen readers don't announce them. No `aria-invalid` / `aria-describedby` on errored fields; errors are silent to AT. |
| S3 | **Keyboard a11y** | Custom selectable "cards" (stage / needs / ownership / amount) and the `UploadZone` (`role="button"` with no `tabIndex`/key handler) are not keyboard-operable or have no visible focus state. Selection state is conveyed by color only — no `aria-checked`/`aria-pressed`. |
| S4 | **Component inconsistency** | The base `Button` ships `rounded-md` (lg) but is overridden to `rounded-xl` at nearly every call site; `size="lg"` `px-8` overridden to `px-6/px-7`. Radii are ad-hoc across primitives (buttons `xl`, cards `2xl/3xl`, inputs default `md`). Both `<Toaster>` and `<Sonner>` are mounted. Border opacity drifts (`/60`, `/70`). |
| S5 | **Typography discipline** | Heavy reliance on tiny uppercase tracked labels (`text-[10px]`/`[11px]`/`text-xs uppercase`) for eyebrows, chips, stat labels, table headers, **and form field labels** — legibility and hierarchy fatigue. Arbitrary one-off sizes (`text-[15px]`, `[13px]`, `[11px]`, `[4.25rem]`) instead of a disciplined scale. |
| S6 | **Localization gaps** | Entire admin area (Login, Layout, Inbox, Detail) and `NotFound` are hardcoded English while the public site is fully localized — jarring for a Nordic team. |
| S7 | **Alignment** | Navbar/mobile-menu max width is `1100px`; page content is `1200px` (`container-page`). Nav edges never line up with section content edges. |
| S8 | **Color contrast** | Heritage gold as a *text* color (`--primary` 38° 60% 45%) on the ivory background is used for small text (eyebrows, links, `text-primary` labels) — likely fails WCAG AA 4.5:1 for body-size text. Needs measurement. `line-through` rows in WhyUs use muted-on-muted. |
| S9 | **Privacy** | Apply form persists applicant PII (name, email, phone, company, repayment plan) to `localStorage` in plaintext (`mi.apply.v1`) with no expiry or notice. |

---

## 1. Home / Landing (`/` — `Index.tsx` + `sections.tsx`)

A long single-page composition: Hero → ProofBand → WhyUs → HowItWorks → Criteria → Assurance → Testimonials → About → FAQ → FinalCTA.

**1. Current issues**
- Hero "live application capital card" shows a fabricated applicant (*Sofie Lund · Café Nord · #2287*) styled to look like a real record — reads as a real customer/data and undermines trust on a finance site.
- Two competing primary CTAs in the hero ("Start" filled + "How it works" ghost-with-border) — the bordered ghost reads almost as primary, diluting the click target.
- Decorative star ratings (`Star … aria-hidden`) appear in Hero and Testimonials but the rating value is never exposed as text to assistive tech.

**2. Visual hierarchy**
- Hero is balanced. Lower down, **every** section opens with the same eyebrow + display H2 + muted sub pattern; with ~9 near-identical headers the page flattens — nothing signals "this section matters more." ProofBand (navy) and FinalCTA (navy) are the only tonal breaks.
- About's stat numbers use `gradient-text` (gold gradient → transparent fill) — at display size it's a focal point that competes with the actual heading beside it.

**3. Spacing**
- Generally consistent (`py-24 sm:py-28`). ProofBand (`py-16 sm:py-20`) and the marquee (`mt-20`) are the exceptions; mostly fine.
- Section content sits at `1200px` but the fixed nav sits at `1100px` (S7) — the CTA in the nav is inset from the hero content below it.

**4. Typography**
- Good display/body pairing. But stacked tiny uppercase labels (eyebrow `text-[11px]`, chips, stat labels `text-[10px]–[12px]`) repeat in nearly every section (S5).
- Hero H1 `lg:text-[4.25rem]` is a magic number outside any scale.

**5. Component inconsistencies**
- Hero/FinalCTA CTAs override button radius/padding (S4). Avatars are bespoke initials components (fine) but the star row is re-implemented inline in two places instead of a shared component.

**6. Accessibility**
- Star ratings not labeled (S3/text alt). 
- Marquee duplicates trust items (`[...items, ...items]`) — the second set is announced again to screen readers (should be `aria-hidden`).
- `gradient-text` numbers rely on transparent text fill; verify contrast and that they remain legible if background-clip is unsupported.
- Anchor nav (`/#why`) is fine, but there is no skip-to-content link for keyboard users past the fixed header.

**7. Trust / credibility** (highest-severity area)
- ProofBand stats ("200+ Iværksættere finansieret", "7 dage", "0 kr.") and the three Testimonials (Sofie/Markus/Astrid) and About stats are unverifiable/placeholder. For a capital provider this is a credibility *and* potentially a marketing-claims risk.
- No regulatory/legal anchoring anywhere on the page (no company entity, no CVR/org-nr, no risk note).

**8. Mobile**
- Hero floating badges correctly hidden (`sm:block`); card centers. Good.
- Long Danish strings ("Iværksættere finansieret", criteria copy) risk awkward wrapping in tight multi-column grids on small/narrow screens — needs spot-check at 320px.

---

## 2. Apply / Application flow (`/ansog` — `Apply.tsx`, `StepProgress`, `UploadZone`)

6-step wizard (contact → company → needs → ownership → amount → upload+terms) with localStorage draft, Zod validation, Supabase insert + file upload + confirmation email. **This is the conversion-critical page and has the most a11y debt.**

**1. Current issues**
- **No label↔input association** (S2): every `<Field>` renders a `<Label>` and a sibling `<Input>` with no `htmlFor`/`id`. Tapping a label doesn't focus the field.
- Errors render as plain text under the field with no `aria-invalid`/`aria-describedby` and no focus moved to the first error on failed `next()` — keyboard/AT users get no feedback that validation failed.
- Custom radio cards (Step2 stage, Step4 ownership) hide the real radio with `sr-only` and style the **label** for selection — but there is no `focus-within` ring, so a keyboard user navigating radios sees no focus indicator on the visible card (S3).
- Step3 "needs" uses `<button>` toggles with selection shown only by color — no `aria-pressed`/`role` grouping; the multi-select semantics ("Kun økonomi" clears others) are invisible to AT.
- `UploadZone` outer `div` has `role="button"` but **no `tabIndex`, no key handler, no `aria-label`** — not reachable or operable by keyboard.
- No client-side file size/type rejection feedback (silently `continue`s on upload error in `Apply.tsx`).

**2. Visual hierarchy**
- Reasonable: centered header → card → StepProgress → step heading → fields → nav buttons. The step `<h2>` and field labels compete because labels are uppercase micro-text while values/inputs are normal — the eye struggles to scan the form.

**3. Spacing**
- Field stack (`space-y-5`), grids (`gap-4`) consistent. Fine. Footer nav (`mt-10`) good.

**4. Typography** (S5, acute here)
- Form field labels are `text-xs font-medium uppercase tracking-wider text-muted-foreground` — **uppercase micro-labels are a poor choice for form inputs**: lower legibility, no clear field affordance, and muted color reduces contrast. Field labels should be normal-case, ~14px, foreground color.
- Terms text is entirely `text-muted-foreground` with no visible/linked Terms or Privacy targets.

**5. Component inconsistencies**
- Selection cards are re-implemented three times (Step2/3/4/5) with slightly different markup (radio vs button, different padding `p-4`/`p-5`) instead of one shared `OptionCard`. Active styles repeat (`border-primary bg-primary/5 shadow-glow`).
- Buttons override radius again (S4).

**6. Accessibility** — see Current issues (S2/S3). Additionally: required fields aren't marked (`*` / `aria-required`); `StepProgress` conveys progress visually but isn't exposed as an accessible progress indicator; success screen `<h1>` is fine but focus isn't moved to it on submit.

**7. Trust / credibility**
- localStorage PII persistence with no notice (S9).
- Terms checkbox references terms that don't exist/aren't linked.
- No reassurance about data handling at the point of upload (who sees my business plan?).

**8. Mobile**
- `StepProgress` labels are `hidden … sm:block` — on phones only numbered dots show; the header "step n / total" eyebrow compensates. Acceptable.
- Amount presets `grid-cols-3` and needs `grid-cols-2` adapt well. Generally the strongest mobile page.

---

## 3. Admin Login (`/admin/login` — `AdminLogin.tsx`)

**1. Current issues** — Hardcoded English (S6); open self-service **sign-up** path on a restricted admin surface (anyone can create an account, then is gated by role) — acceptable but should be visually framed as "request access," and signup is prominently toggled.
**2. Hierarchy** — Clean single card; fine.
**3. Spacing** — Fine.
**4. Typography** — Field labels uppercase micro-text again (S5).
**5. Components** — Labels not associated with inputs (S2); button radius override (S4).
**6. Accessibility** — `htmlFor`/`id` missing; otherwise the native `<form>` + `required` is decent.
**7. Trust** — Fine for an internal screen.
**8. Mobile** — `max-w-md` card centers; fine.

---

## 4. Admin Layout (`AdminLayout.tsx`)

**1. Current issues** — Hardcoded English (S6). "No access" and loading states are minimal. Sign-out is an **icon-only button with no text/`aria-label`** (S3).
**2. Hierarchy** — Header + single "Inbox" nav item; fine but the nav is almost empty.
**3. Spacing** — `h-16` header, `py-8` main; consistent with `container-page`. Fine.
**4. Typography** — OK.
**5. Components** — Reuses Logo/ThemeLangControls (good consistency).
**6. Accessibility** — Sign-out needs an accessible name; loading spinner has no `aria-live`/label.
**7. Trust** — N/A internal.
**8. Mobile** — Header wraps acceptably.

---

## 5. Admin Inbox (`AdminInbox.tsx`)

**1. Current issues**
- The five status "stat cards" (new/reviewing/accepted/rejected/archived) **look like filter chips but aren't clickable** — false affordance; clicking does nothing.
- Whole-row click isn't supported — only the reference link navigates (small target). Hardcoded English (S6).
- No pagination/virtualization — one unbounded `select` of all applications.
- Loads all rows then filters client-side; no empty/error distinction beyond "No applications yet."

**2. Hierarchy** — Stat row → table. Reasonable, but the non-interactive stat cards dominate visually over the actual working table.
**3. Spacing** — `space-y-6`, `gap-3` consistent. Fine.
**4. Typography** — Table headers uppercase micro (acceptable for tables); status labels lower-case raw enum strings ("reviewing") rather than friendly labels.
**5. Components** — Status colors defined inline as a `Record` here and **again** in `AdminDetail` (badge) — duplicated source of truth.
**6. Accessibility** — Table is semantic (`<thead>`/`<th>`) — good. But status conveyed by color+text badge is fine; row hover only, no keyboard row focus.
**7. Trust** — N/A internal.
**8. Mobile** — **Not responsive**: wide 7-column table in `overflow-x-auto` — horizontal scroll on phones, cramped. Needs a stacked card layout at `sm`. Stat grid `sm:grid-cols-5` collapses to 1 column on mobile (very tall).

---

## 6. Admin Detail (`AdminDetail.tsx`)

**1. Current issues**
- `any` typing throughout (`app`, `files`, `notes`) — not UI but signals fragility.
- Status change is immediate with **no confirmation** (accept/reject are consequential).
- Both a `<Badge>` and a status `<Select>` show status — redundant.
- Internal notes show timestamp but **no author name** (only stores `author_id`). Hardcoded English (S6).
- Download + back buttons partly icon-only (download has no label) (S3).

**2. Hierarchy** — Header card → 2/3 detail + 1/3 notes. Good structure.
**3. Spacing** — Consistent card grid (`gap-6`). Fine.
**4. Typography** — `Row` labels uppercase micro; values inherit. The 3-column `Row` grid puts label/value in a tight ratio.
**5. Components** — Reuses `Section`/`Row` locally (good); status-color map duplicated from Inbox (S4).
**6. Accessibility** — Download icon button needs a label; status `<Select>` is Radix (accessible). `whitespace-pre-wrap` description fine.
**7. Trust** — N/A internal, but signed-URL download (60s) is a good practice.
**8. Mobile** — `Row` `grid-cols-3` stays 3 columns on mobile → label column squeezes long Danish/English values; header flex wraps OK. Notes column stacks under content (`lg:col-span` only) — fine.

---

## 7. NotFound (`/*` — `NotFound.tsx`)

**1. Current issues** — **Completely off-brand**: bare `bg-muted`, `text-4xl font-bold` (not `font-display`), no Navbar/Footer, no theme/brand, English only, and uses a raw `<a href="/">` that triggers a full page reload instead of `<Link>`. Looks like an unfinished scaffold.
**2. Hierarchy** — Minimal centered text; acceptable but generic.
**3. Spacing** — Trivial.
**4. Typography** — Doesn't use the type system at all.
**5. Components** — Uses none of the design system.
**6. Accessibility** — `console.error` on every 404 (noise); link is fine.
**7. Trust** — A broken-feeling 404 erodes confidence.
**8. Mobile** — Centers; fine.

---

# Redesign Plan

Sequenced by **impact ÷ effort**. Phase 1 items are correctness/trust/a11y and should land before cosmetic work.

### Phase 1 — Trust, compliance & accessibility foundations (highest priority)
1. **Truth in content (S1).** Replace fabricated stats/testimonials/sample applicant with either real, attributable data or clearly framed illustrative/"example" labels. Reframe the hero card as an explicit *example* ("Eksempel"). Owner decision needed on which numbers are real.
2. **Legal & regulatory layer (S1).** Real Terms and Privacy pages/routes (replace `href="#"`), company entity + CVR/org-nr + address in footer, a short data-handling note on the Apply upload step, and any required risk/financial disclosure. *Coordinate with the client — this is content/legal, not just UI.*
3. **Form accessibility (S2/S3).** Introduce a shared `Field` that wires `htmlFor`↔`id`, `aria-invalid`, `aria-describedby` for errors, `aria-required`; move focus to the first error on failed validation. Make selection cards real radios/checkboxes with `focus-within` rings and `aria-checked`; make `UploadZone` keyboard-operable (`tabIndex`, Enter/Space, `aria-label`). Add a skip-to-content link.
4. **PII in localStorage (S9).** Stop persisting sensitive fields, or add explicit consent + expiry + a "clear draft" control.
5. **Localize the admin + 404 (S6).** Route admin strings through `t()` (add `en` as the admin default if preferred) and rebuild NotFound on the design system with `<Link>` and Navbar/Footer.

### Phase 2 — Design-system consolidation
6. **Button/radius normalization (S4).** Set the Button variants' radii/padding to the values actually used (`rounded-xl`) so call sites stop overriding; define a radius scale and apply consistently (inputs, cards, buttons). Remove the duplicate toaster.
7. **Type scale (S5).** Define a small token scale (e.g. `label`, `body`, `lead`, `h3…h1`, `display`) and replace arbitrary `text-[15px]/[13px]/[11px]/[4.25rem]`. **Convert form field labels to normal-case ~14px foreground**; reserve uppercase-tracked micro-text for true eyebrows/overlines only.
8. **Shared components.** Extract `OptionCard` (used by stage/needs/ownership/amount), `StarRating` (with accessible label), and a single `STATUS_META` map (color + localized label) shared by Inbox and Detail.
9. **Contrast pass (S8).** Measure gold-as-text on ivory; darken `--primary` for text use or restrict gold to large text/icons/fills and use foreground/navy for small text. Fix `line-through` muted rows.
10. **Alignment (S7).** Unify nav and content to one container width (`1200px`).

### Phase 3 — Page-level polish
11. **Landing hierarchy.** Differentiate section headers (vary scale/tone; not every section needs an eyebrow); make the marquee's duplicated set `aria-hidden`; reduce the two-equal-CTA tension in the hero (one primary, one quieter text link).
12. **Admin Inbox responsiveness & function.** Make status cards real filters (or visually demote them to read-only stats), add a stacked card layout below `sm`, full-row click targets, friendly status labels, and pagination.
13. **Admin Detail safety.** Confirm consequential status changes (accept/reject), show note author names, label icon-only buttons, replace `any` with generated Supabase types.
14. **Motion & reduced-motion review.** Keep current reduced-motion handling; ensure new interactive states also have non-motion focus indicators.

### Suggested deliverable order
`Phase 1 (3,5 first — they're pure code; 1,2,4 need client/content input) → Phase 2 (6–10) → Phase 3 (11–14)`.

**Open questions for the client before building:**
- Which stats/testimonials are real and may be published?
- Legal entity details (name, CVR/org-nr, address) and existing Terms/Privacy copy?
- Preferred admin UI language (EN vs localized)?
- Any regulatory disclosures required for the capital offering in DK/NO/SE?
