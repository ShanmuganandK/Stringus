# AGENTS.md — Stringus Organization Website

Engineering, design, and workflow guidelines for AI coding agents and contributors working in this repository.

---

## 1. Tech Stack

- **Framework:** Astro 5 (`output: 'static'`) + React Islands (`@astrojs/react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + semantic CSS custom properties (`src/styles/tokens.css`)
- **Language:** TypeScript (strict Astro tsconfig)
- **Icons & Typography:** `lucide-react`, self-hosted `@fontsource-variable/*` fonts (`Bricolage Grotesque`, `Plus Jakarta Sans`)
- **Hosting:** Netlify (`netlify.toml`, Node 22)

---

## 2. Core Engineering & Design Rules

1. **Design Tokens Only (No Raw Hex Drift):**
   - Define all colors in `src/styles/tokens.css` (supporting both light and `[data-theme="dark"]`).
   - Never hardcode raw hex color literals (`#rgb`, `#rrggbb`, `#rrggbbaa`) inside components, layouts, or pages. Enforced by `npm run lint:hex`.
2. **Privacy-First by Construction:**
   - Self-hosted fonts via `@fontsource*` only — zero external font CDNs (`fonts.googleapis.com`, etc.).
   - Zero third-party analytics, tracking pixels, ad SDKs, or off-origin marketing scripts on `stringus.com`.
3. **Single Source of Truth:**
   - Product catalog, statuses, GitHub origin metadata, and required disclosures (e.g., PCI-aware on-device architecture for Manage Cards / Personal Vault; interface-only disclaimer for Stream Interface) live in `src/data/products.ts`.
   - Organization identity, brand metadata, digital contact channels, and navigation routes live in `src/data/site.ts` (keep organization-only: brand, domain, and emails only, with zero location/address indications, zero GitHub links, zero personal identity, and zero long hyphens `—`/`–`).
   - Apply the installed human-writing and copy skills (`humanizer`, `copywriting`, `copy-editing`, `writing-guidelines`, `brand-guidelines`) before editing marketing or website prose.
   - Pages and UI components must derive from these data modules rather than duplicating product copy or status flags.
4. **Honest Product Claims & Required Disclosures:**
   - Never fabricate shipped features, store ratings, testimonials, or user counts.
   - Preserve exact scope boundaries for **Manage Cards / Personal Vault** (strictly on-device / zero-server PCI-aware design) and **Stream Interface** (player UI only; no hosted/supplied media streams).
5. **Accessibility & Reduced Motion:**
   - Maintain WCAG AA contrast, semantic landmarks, keyboard navigation, and visible focus styles.
   - Respect `@media (prefers-reduced-motion: reduce)` for all animations and interactive SVG motifs.

---

## 3. Mandatory Skills Workflow (Phase 2+)

Global skills are installed in `~/.gemini/config/skills/` and must be applied during UI design, implementation, and review:

- **`ui-ux-pro-max`:** Query design direction, palettes, typography pairings, and UX checklists before designing new sections or components.
- **`impeccable`:** Read `reference/craft-floor.md` before UI edits and run critique/audit reviews to eliminate generic AI patterns and visual debt.
- **`web-design-guidelines` & `react-best-practices`:** Audit HTML accessibility, responsive ergonomics, and React Island performance/state patterns.
- **`visual-qa`:** Run `npm run qa:visual` after building and inspect `.qa-artifacts/` screenshots directly across desktop, tablet, and mobile viewports before declaring UI work done.

---

## 4. Git & Deployment Discipline

- **Local-First Until Approved:** Keep commits local on `main`. **Never** add a GitHub `origin` remote or run `git push` without explicit user approval after verifying the real built website.
- Keep `tinku.stringus.com` completely isolated and untouched — `stringus.com` only links out to it cleanly.

---

## 5. Verified Workspace Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start Astro local development server (`--host`) |
| `npm run build` | Build production static site + sitemap into `dist/` |
| `npm run preview` | Preview built `dist/` locally |
| `npm run lint` | Run ESLint 9 across `.astro`, `.ts`, `.tsx`, `.mjs` |
| `npm run lint:hex` | Fail if any raw hex colors appear outside `src/styles/tokens.css` |
| `npm run typecheck` | Run `astro check && tsc --noEmit` |
| `npm run qa:visual` | Serve `dist/` locally and verify desktop & mobile screenshots via Playwright |
| `npm run verify` | Run `lint`, `lint:hex`, `typecheck`, and `build` in sequence |
