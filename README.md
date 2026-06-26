# Armory — AI Workflow Infrastructure Landing Page

Next.js 14 + TypeScript + Tailwind CSS. Implements both competition features:

- **Feature 1** — Pricing table (3 tiers × Monthly/Annual × USD/INR/EUR) with DOM-isolated text node updates. Currency/billing toggles dispatch a `CustomEvent`; `IsolatedPrice` components listen and patch only `textContent` — no React re-render of surrounding layout. Verifiable via React DevTools Profiler (no parent highlight on toggle).

- **Feature 2** — Bento grid (desktop, 3-col hairline grid) ↔ Accordion (mobile) with a single shared `activeIndex` state. No active index is "transferred" — both layouts read from the same state variable, so breakpoint transitions are seamless by construction. Built with zero animation libraries; pure CSS `transition` + WAAPI for hero orchestration.

## Setup

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Design tokens

| Name | Hex |
|------|-----|
| Arctic Powder | `#F1F6F4` |
| Forsythia | `#FFC801` |
| Nocturnal Expedition | `#114C5A` |
| Mystic Mint | `#D9E8E2` |
| Deep Saffron | `#FF9932` |
| Oceanic Noir | `#172B36` |

Fonts: JetBrains Mono (headings, numbers, code) + Inter (body) — loaded via Google Fonts.

## Motion budget

| Type | Duration | Easing |
|------|----------|--------|
| Micro interactions | 175ms | ease-out |
| Layout reflows | 350ms | ease-in-out |
| Hero orchestration | ≤500ms total | per-element delay 0–400ms |

## Deploy to Vercel

```bash
npx vercel
```

Or push to GitHub and import at vercel.com.
