# DESIGN.md — Stringus Visual World & Craft Spec

## 1. Visual World: Precision Mineral & Signal Cobalt Workshop

Stringus builds focused consumer software in Dubai, UAE. Rather than imitating neon dark-SaaS agencies or cream-and-terracotta editorial blogs, `stringus.com` embodies a crisp, tactile engineering studio workbench:

- **Primary Surface:** Architectural mineral paper (`--color-surface`) paired with clean white cards/specimens (`--color-surface-elevated`) and subtle stone containers (`--color-surface-subtle`).
- **Inverted Spotlight Band:** High-contrast studio ink band (`--color-surface-ink`) reserved exclusively for spotlighting Tinku Math as our single active focus.
- **Accents:** Signal Cobalt (`--color-accent`) for primary actions, interactive strings, and focus indicators; Warm Brass (`--color-brass`) for precision anchor pegs and active pins.
- **Dark Mode:** Deep slate-ink (`[data-theme="dark"]`) preserving ≥ 4.5:1 text contrast, explicit `color-scheme: dark`, and tuned status badges.

---

## 2. Typography Roles (Self-Hosted Variable Fonts)

- **Display (`--font-display`):** `Bricolage Grotesque Variable` — expressive, slightly sculptural humanist-grotesque for `h1`–`h4`, carrying personality without system-font flatness or gimmicky single-word accent styling.
- **Body & UI (`--font-sans`):** `Plus Jakarta Sans Variable` — clean legibility (`16px+` base, `65–75ch` measure) with `tabular-nums` for metric counts and comparisons.

---

## 3. Signature Visual & Interactive Mechanics

1. **Bespoke Hero Visual (`public/images/stringus-hero.webp`):** Editorial ink-and-wash illustration expressing "String Us": seven diverse everyday people standing before an optimistic rising-sun horizon, each holding the same continuous, sleek luminous cobalt-and-gold digital string that connects everyone together, with zero text artifacts. (Previous holding-hands and braided-rope versions are safely preserved in `assets-archive/`.)
2. **Resonance String (`ResonanceString.tsx`):** A physical-feeling SVG harmonic string anchored between two brass pegs in the hero workbench. Moving across or pressing any commitment node plucks the Bezier curve via damped spring physics to explain how Stringus brings people together with security first, zero stored data, and customer-owned exportable records (halting cleanly at rest, disabled under `prefers-reduced-motion`).
3. **Playable Tinku Math Specimen (`TinkuLiveSpecimen.tsx`):** Live, authentic Grade 1–2 interactive questions rendered in the Tinku Math spotlight band with real mascot expressions (`Tinku_Mascot.webp`, `Tinku_Happy_2.webp`, `Tinku_Encourage_2.webp`) and a tab toggle to inspect verifiable privacy & build proof.
4. **Standard Comparator (`StandardComparator.tsx`):** Interactive side-by-side switch contrasting social/form/cloud platforms that collect and hold shared user data against Stringus’s security-first, zero-storage, customer-owned exportable model.
5. **Studio Bench Explorer (`StudioBenchExplorer.tsx`):** Interactive specification ledger letting visitors inspect Stringus Notes, Manage Cards / Personal Vault, Nifty 50 Intraday Tracker, and Stream Interface without flattening them into repetitive cards.
6. **Conversation Starter (`ConversationStarter.tsx`):** Topic-driven Netlify Forms contact workflow synced to `?topic=` URL parameters with instant `hello@stringus.com` clipboard copy.

---

## 4. Refused Patterns (`impeccable` Craft Floor)

- Zero eyebrow/kicker labels above headings.
- Zero uniform same-size icon-card grids or nested cards.
- Zero numbered steps (`01 / 02 / 03`) unless sequence-critical.
- Zero gradient text, decorative glassmorphism, one-sided colored border bars, or emoji standing in for icons.
- Zero raw hex color literals outside `src/styles/tokens.css` (enforced by `npm run lint:hex`).
