# AGENTS.md — NGO Website Build Instructions

This file is the source of truth for this project. Follow it exactly.
If a decision here conflicts with a "best practice" default, THIS FILE WINS.
Do not silently substitute a generic pattern because it's more common.

## What this project is

A donation-focused website for a health/poverty/children-focused NGO.
Primary audience: everyday individual donors (not major donors, not
institutional funders). Primary goal: convert a first-time visitor into
a donor within one visit, with dignity-centered storytelling — not
guilt-driven or pity-driven framing.

## Stack (locked — do not suggest alternatives)

- TanStack Start (TanStack Router + Vite + Nitro), TypeScript
- Tailwind CSS v4 — configured to the custom tokens below, NOT default palette
- Content lives in code: `/content` directory of JSON files,
  edited directly via git. NO headless CMS. NO WordPress. The site owner
  is the sole maintainer and edits content by hand.
- Donations: embedded via a hosted donation platform (Stripe Payment
  Links, Donorbox, or Give Lively — pick one and use it as an embed/
  redirect). DO NOT build custom payment/recurring-billing logic.
- Forms: React Hook Form + Zod
- Server functions: TanStack Start `createServerFn` for form handling
- Animation: Motion (Framer Motion) — used sparingly, for orchestrated
  moments only (hero load-in, scroll reveals, the impact ledger). Not
  for decorative flourishes throughout.
- Images: standard `<img>` tags (no framework image component needed)
- Fonts: self-hosted via `@fontsource-variable` packages (Inter + Fraunces)
- Deploy target: Vercel (via Nitro Vercel adapter)
- Analytics: Plausible (script tag, not GA4)

## Explicitly rejected — do not introduce these

- No component library (shadcn/ui, MUI, Chakra) for anything
  brand-visible (hero, feature sections, CTAs, the ledger element).
  These fight a custom design toward generic defaults.
  Utility-only components (form inputs, modal/dialog primitives,
  accordion for FAQ, mobile nav) may be hand-built simply — they don't
  need visual distinctiveness, just correctness.
- No CMS of any kind (headless or otherwise).
- No custom donation/payment backend.
- No global state library (Redux, Zustand). React state is sufficient.
- No AI personalization, donor CRM integration, or multi-agent content
  features. Out of scope for this project's size.

## Design system

### Palette (use these exact values — a strict 60 / 30 / 10 split.
### Do not default to blue/green "trust" colors or template gradients)

- 60% — Neutral ground (backgrounds, page surface): `#E8ECEF`
  (rgb 232 236 239)
- 30% — Main — ocean teal (type, primary CTAs, dark sections): `#0F5560`
  (rgb 15 85 96)
- 10% — Accent — coral (small signals only: dots, ticks, badges,
  progress, active markers): `#FF6A4D` (rgb 255 106 77)

Derived tokens live in `src/globals.css`:

- `surface` `#E8ECEF`, `surface-secondary` `#DFE5E9`,
  `surface-tertiary` `#D2DBE1`, `surface-inverse` `#0F5560`
- `text` `#0F5560`, `text-secondary` `#4E6A70`
- `primary` `#0F5560` / `primary-hover` `#0B434C` — CTA fills only
- `accent` `#0F5560` — links, icons, small text on light surfaces
- `coral` `#FF6A4D` — never text on light; `coral-soft` `#FFE7E1` and
  `coral-ink` `#B03A1E` are the accessible text-on-tint pair
- `border` `#C2CFD6` (hairlines only, never a fill)

Contrast rules: white text only on `primary`/`surface-inverse`
(8.4:1). Coral is never used as body text on the neutral surface
(2.4:1) — use `coral-ink` on `coral-soft` instead. Do not reintroduce
gold or warm-off-white surfaces.

### Typography

- Display/headline font: a warm humanist serif with real character
  (Fraunces or similar — NOT Playfair Display, which is the generic
  "AI premium" default)
- Body font: a clean grotesk (Inter or General Sans)
- Numerals/stats: tabular figures, monospace-adjacent — numbers should
  read as precise and audited, not decorative

### Layout principles

- NO card-based sections with drop shadows. Use generous whitespace and
  thin hairline rules (using the gold accent, sparingly) to separate
  sections instead.
- NO stock-photo hero of a child looking sad or performatively joyful.
  The homepage hero leads with a real, specific statistic set in large
  serif type (e.g. "1,204 families reached this year") — the number
  itself is the visual centerpiece, not a background image.
- Photography (once available) must be documentary-style: subjects
  looking at camera or engaged in real activity. Never posed "pity"
  imagery.
- Signature element: an "impact ledger" — a recurring typographic
  module styled like a hand-kept accounting record (e.g. "Since 2019 —
  1,204 families / 340 children / 12 communities"). Reused consistently
  across homepage, About, and Impact pages as the site's structural
  signature. This must be hand-built, not a borrowed template block.

## Content architecture

- All page copy, stats, and program descriptions live in
  `/content/*.md` or `/content/*.json`.
- Structure content cleanly separated from components NOW, even though
  there's no CMS today — if a future maintainer needs a CMS, migration
  should be a contained data-layer swap, not a rewrite.

## Non-negotiable quality bars

- Accessibility: WCAG AA minimum. Many grant funders check this —
  treat it as a real requirement, not a nice-to-have.
- SEO: proper meta tags, sitemap, structured data (Organization,
  Donation schema where applicable). Don't ship pages that lose this benefit.
- Performance: images optimized manually (responsive sizing, lazy loading), fonts self-hosted, no render-blocking third-party scripts beyond Plausible and the donation embed.

## Working process

- Use Plan Mode for anything structural (new page, the ledger
  component's data model, content schema) before writing files.
- Keep component effort uneven on purpose: the hero, the donation
  flow, and the impact ledger deserve the most design care. Nav,
  footer, and FAQ should be simple and correct, not over-engineered.
- If you (the agent) are about to reach for a generic Tailwind
  "SaaS landing page" pattern — centered headline, gradient mesh,
  bento grid — stop. That is exactly the look this project is
  built to avoid. Re-read the Design System section above instead.

## Agent skills

### Issue tracker

Issues and specs live as local markdown files under `.scratch/`. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context layout — `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
