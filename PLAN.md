# Stringus Organization Website — Master Plan

**Organization:** Stringus (`https://stringus.com`)  
**Base:** Dubai, UAE  
**Founder:** Shanmuganand Kanniappan  
**Mission:** Independent B2C consumer technology studio building thoughtful, privacy-respecting apps for real everyday problems.

---

## 1. Strategic Direction & Visual Concept

- **Positioning:** Human-first independent B2C software studio — privacy-by-construction, offline-first performance, calm non-punitive UX, and Web + Native mobile reach.
- **Visual Direction (Phase 2):** *Warm Editorial Tech Studio* (daylight-first surface palette with an intentional deep-ink dark mode, crisp display/body typography via self-hosted `@fontsource` fonts, subtle interactive **Living String** brand motif connecting everyday problems → engineering craft → consumer products, honoring `prefers-reduced-motion`).
- **Privacy Stance on `stringus.com`:** Zero third-party trackers, zero ad pixels, zero external font CDNs.

---

## 2. GitHub Initiative Audit & Full Multi-Product Catalog

Single source of truth lives in `src/data/products.ts`.

### Core Endorsed Consumer Products

1. **Tinku Math** (`/products/tinku`) — **Status: Live (Web PWA + Android in Google Play Review)**
   - **Links & IDs:** Web PWA at `https://tinku.stringus.com` · Android `com.stringus.tinku` · Source repo `ShanmuganandK/studyapp`.
   - **Overview:** Offline-first math practice app for Grades 1–2 (ages 6–8; Grade 3 planned). Includes 36 ready skills across 27 procedural generators, 85 spoken-ready misconception hints, 84 parent coaching tips, and a PIN-gated Parent Zone with JSON export/import.
   - **Trust Baseline:** 100% on-device `localStorage`, zero accounts, zero ads, zero analytics, zero off-origin requests, zero Android OS permissions.

2. **Stringus Notes** (`/products/notes`) — **Status: Upcoming**
   - **Overview:** Calm, fast, offline-first personal notes app featuring instant search, distraction-free writing, and zero cloud lock-in.

3. **Manage Cards / Personal Vault** (`/products/vault`) — **Status: In Exploration**
   - **Origin Repo:** `ShanmuganandK/PasswordManagerApp` (Android Kotlin + AES-256-GCM encryption + biometric unlock concept + password expiry tracking).
   - **Architecture & Compliance Note:** Explicitly documents a **PCI-aware, strictly on-device, zero-server vault architecture** — Stringus never transmits, processes, or stores cardholder data or secrets on backend servers.

4. **Nifty 50 Intraday Tracker** (`/products/nifty-tracker`) — **Status: In Exploration**
   - **Origin Repo:** `ShanmuganandK/Nifty_Intraday_Tracker` (React Native mobile companion).
   - **Overview:** Focused market-tracking companion for Indian day traders and investors — Nifty 50 quotes, 15-minute intraday charts, previous-day close reference line, volume bars, and live market open/closed indicator without full-brokerage clutter.

5. **Stream Interface / IPTV Player Client** (`/products/stream-interface`) — **Status: Concept / Lab**
   - **Overview:** Clean, ad-free bring-your-own-playlist streaming **player interface** focused on playback ergonomics, EPG/channel clarity, and cross-device navigation.
   - **Explicit Boundary Disclosure:** Stringus provides the **player interface only** and does **not** host, supply, curate, or distribute any media streams or content.

### Stringus Lab & R&D Initiatives (Featured on `/products` and `/about`)

- **Mindcraft Games** (`ShanmuganandK/mindcraft-games`): React Native Expo multi-game casual platform exploring modular mini-games and unified mobile interaction patterns.
- **Prime Number AI: The Dimensions Project** (`ShanmuganandK/Primenumber_nueral_network`): Experimental neural-network research modeling integers as multi-dimensional arithmetic entities (primorial base endings, parity densities, digit-sum ratios) to study structural prime footprints.

---

## 3. Extensive Multi-Page Site Map

| Route | Purpose |
|---|---|
| `/` | Organization Home: Living String hero, Mission & Studio Pillars, Interactive Tinku flagship stage, Multi-Product Ecosystem preview, Founder's Note, Contact CTA. |
| `/products` | Extensive Products Directory with status filters (`All`, `Live`, `Upcoming`, `In Exploration`, `Lab`), privacy badges, endorsement overview, and links to dedicated product pages. |
| `/products/tinku` | Dedicated Tinku Math showcase (Play Store website target, interactive mode preview, Privacy Nutrition Label, Web PWA & Android status). |
| `/products/notes` | Upcoming Stringus Notes showcase and early-interest contact CTA. |
| `/products/vault` | Manage Cards / Personal Vault overview with transparent on-device security & PCI-scope explanation. |
| `/products/nifty-tracker` | Nifty 50 Intraday Tracker feature showcase & roadmap. |
| `/products/stream-interface` | Streaming Player Interface concept page with explicit interface-only positioning. |
| `/about` | Organization story, Dubai/UAE base, B2C engineering standards, and Stringus Lab R&D. |
| `/founder` (+ `/shan` `301` redirect) | Personal profile of Shanmuganand Kanniappan (Software Architect, Generative AI, filmmaking/short films, quote *"Our Contribution to the Society should be significant!"*, verified social links). |
| `/privacy` | Organization-level Privacy Commitment (zero third-party tracking on `stringus.com`, links to `https://tinku.stringus.com/privacy.html` for Tinku's app policy). |
| `/contact` | Contact Us & "Suggest an Everyday Problem" form (Netlify Forms compatible, zero backend/trackers). |

---

## 4. Phased Execution Roadmap

- **Phase 0 — Antigravity Skills Upgrade (Complete):** Installed global UI/UX & engineering skills (`ui-ux-pro-max`, `impeccable`, `frontend-design`, `web-design-guidelines`, `react-best-practices`, `visual-qa`) in `~/.gemini/config/skills/`.
- **Phase 1 — Local Git & Astro Foundation (Complete):** Initialized local `main` branch (no GitHub remote yet), documented `PLAN.md` & `AGENTS.md`, scaffolded Astro 5 + React + Tailwind v4 + TypeScript with lint/hex/typecheck/Playwright QA guards.
- **Phase 2 — Design System & Brand Identity (Next):** Use `ui-ux-pro-max` and `impeccable` to finalize palette tokens, typography hierarchy, custom Stringus brand mark, and Living String visual language.
- **Phase 3 — Extensive Multi-Page Build:** Implement all product pages, interactive components, dark/light theme support, SEO/JSON-LD, and Netlify Forms contact flow.
- **Phase 4 — Audit, Visual QA & Cutover:** Run `impeccable` critique/audit, `web-design-guidelines` review, multi-viewport Playwright QA, user review, then create & push to GitHub `origin` and configure Netlify `stringus.com` cutover.

---

## 5. Open Clarifications Before Phase 2

1. Confirm whether *"existing ongoing app of Pockets"* from earlier voice input meant *"ongoing app of focus"* (**Tinku Math**) or a separate **Pockets** product to include in `src/data/products.ts`.
2. Confirm preferred organization contact email (`hello@stringus.com` vs `tinku@stringus.com`) and whether `/founder` (with `/shan` 301 redirect) fits your personal profile route.
