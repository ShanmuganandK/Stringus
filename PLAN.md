# Stringus Organization Website — Master Plan

**Organization:** Stringus (`https://stringus.com`)  
**Scope:** Independent IT organization (pre-registration: share brand, domains `stringus.com` / `tinku.stringus.com`, and digital email contacts only; zero location/address details and zero GitHub links)  
**Digital Contacts:** `hello@stringus.com` (organization & ideas) · `tinku@stringus.com` (Tinku Math support)  
**Tagline & Philosophy:** Stringus builds everyday apps that bring people together, put security first, store none of what you share, and let you export and use every record yourself.

---

## 1. Strategic Direction & Visual Concept

- **Positioning:** Human-first independent B2C software organization contrasting social networks, online form tools, and AI platforms that store shared user data by connecting people while storing zero customer data and keeping every record exportable and owned by the user.
- **Visual Direction:** *Precision Mineral & Signal Cobalt Workshop* ([DESIGN.md](DESIGN.md)) with bespoke editorial hero art (`public/images/stringus-hero.webp`, seven people before an optimistic rising-sun horizon each holding the same sleek luminous cobalt-and-gold digital string; previous holding-hands and braided-rope artwork preserved in `assets-archive/`), daylight-first surface palette + dark mode, self-hosted `@fontsource-variable` fonts, and human-authored copy free of long hyphens (`—`/`–`) or AI tells.
- **Privacy Stance on `stringus.com`:** Zero third-party trackers, zero ad pixels, zero external font CDNs.

---

## 2. Multi-Product Catalog

Single source of truth lives in `src/data/products.ts`.

### Core Endorsed Consumer Products

1. **Tinku Math** (`/products/tinku`) — **Status: Sole Active Focus · Live Web PWA (`https://tinku.stringus.com`) + Android (`com.stringus.tinku`) in Google Play Review**
   - Offline-first math practice app for Grades 1–2 (ages 6–8; Grade 3 planned). Includes 36 ready skills across 27 procedural generators, 85 spoken-ready misconception hints, 84 parent coaching tips, and a PIN-gated Parent Zone with JSON export/import.
   - Trust baseline: 100% on-device `localStorage`, zero accounts, zero ads, zero analytics, zero off-origin requests, zero Android OS permissions.

2. **Stringus Notes** (`/products/notes`) — **Status: Upcoming**
   - Calm, fast, offline-first personal notes app featuring instant search, distraction-free writing, and zero cloud lock-in.

3. **Manage Cards / Personal Vault** (`/products/vault`) — **Status: In Exploration**
   - Evolved from Stringus's internal Android Kotlin security prototype (AES-256-GCM encryption + biometric unlock + password expiry tracking).
   - Explicitly documents a **PCI-aware, strictly on-device, zero-server vault architecture** — Stringus never transmits, processes, or stores cardholder data or secrets on backend servers.

4. **Nifty 50 Intraday Tracker** (`/products/nifty-tracker`) — **Status: In Exploration**
   - Derived from an internal React Native market-companion prototype — 15-minute intraday charts, previous-day close reference line, volume bars, and live market open/closed indicator without brokerage clutter.

5. **Stream Interface** (`/products/stream-interface`) — **Status: Concept / Lab**
   - Clean, ad-free bring-your-own-playlist streaming **player interface** focused on playback ergonomics, EPG/channel clarity, and cross-device navigation.
   - Explicitly discloses that Stringus provides the **player interface only** and does **not** host, supply, curate, or distribute any media streams or content.

### Stringus Lab & R&D Initiatives (Featured on `/products` and `/about`)

- **Mindcraft Games:** Multi-game casual mobile platform exploring modular mini-game architecture and consistent mobile interaction patterns.
- **Prime Number AI: The Dimensions Project:** Experimental ML research modeling integers as multi-dimensional arithmetic entities to study structural prime footprints.

---

## 3. Organization Multi-Page Site Map

| Route | Purpose |
|---|---|
| `/` | Organization Home: Bespoke hero visual, interactive Resonance String, Tinku Math active-focus showcase + playable specimen, Standard Comparator, Studio Bench Explorer, Organization Ethos, Contact CTA. |
| `/products` | Extensive Products Directory with URL-synced status filters + Stringus Lab R&D. |
| `/products/tinku` | Dedicated Tinku Math showcase (Play Store website target, interactive specimen, Privacy Nutrition Label, Web PWA & Android status). |
| `/products/notes`, `/vault`, `/nifty-tracker`, `/stream-interface` | Dedicated product dossiers preserving required security and boundary disclosures. |
| `/about` | Organization story, Dubai/UAE base, B2C engineering standards, and R&D lab. |
| `/privacy` | Organization-level Privacy Commitment (`stringus.com` + pointer to `https://tinku.stringus.com/privacy.html`). |
| `/contact` | Topic-driven Netlify Forms contact workbench (`/__forms.html` skeleton) + digital mailboxes (`hello@stringus.com`, `tinku@stringus.com`) + Dubai, UAE notice. |
| `/404.html` | Clean recovery page. |

---

## 4. Confirmed Decisions & Deployment Status

1. **Active Product Focus:** **Tinku Math** is Stringus's sole active focus today; bench items remain clearly labeled.
2. **Organization-Only & Pre-Registration Posture:** Removed all personal names, handles, GitHub links, `/founder`, `/shan`, and all location/address indications (`Dubai`, `UAE`, `PostalAddress`) until formal registration, sharing only the Stringus brand, domain, and digital email contacts (`hello@stringus.com`, `tinku@stringus.com`).
3. **Human Writing & Visual Skills Installed Globally:** UI/UX skills (`ui-ux-pro-max`, `impeccable`, `frontend-design`, `web-design-guidelines`, `react-best-practices`, `visual-qa`), visual/image skills (`canvas-design`, `algorithmic-art`, `banner-design`, `brand`, `hero-image-craft`), and human writing/brand skills (`humanizer`, `copywriting`, `copy-editing`, `writing-guidelines`, `brand-guidelines`).
4. **Hosting & Repo:** Deployed via Netlify (`npm run build` → `dist/`) linked to private GitHub repo (`main`).
