# Crypto Options Course Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Korean-language interactive crypto options learning course at `~/ocp/option-study`, deployed via v-gateway at `https://imac.tail6f34d2.ts.net:5000/proxy/option-study`.

**Architecture:** Next.js 15 (App Router) + TypeScript + Tailwind + Recharts. Pure-TS Black-Scholes/Greeks. MDX content. localStorage progress. PM2 → v-gateway reverse proxy on port 3104.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS 4, shadcn/ui (selectively), Recharts, MDX (`@next/mdx`), Vitest, Pretendard, JetBrains Mono.

**Reference spec:** `docs/superpowers/specs/2026-04-27-crypto-options-course-design.md`

---

## Phase 1 — Foundation & Deploy Skeleton

### Task 1: Scaffold Next.js project

**Files:**
- Create: `~/ocp/option-study/package.json`
- Create: `~/ocp/option-study/tsconfig.json`
- Create: `~/ocp/option-study/next.config.ts`
- Create: `~/ocp/option-study/postcss.config.mjs`
- Create: `~/ocp/option-study/.gitignore`

- [ ] **Step 1: Initialize Next.js with TypeScript + Tailwind**

```bash
cd ~/ocp/option-study
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*" --use-npm --eslint --turbopack --skip-install
```

When prompted about non-empty directory, allow it (the directory has .git/ and docs/ already).

- [ ] **Step 2: Install runtime deps**

```bash
npm install recharts @next/mdx @mdx-js/react @mdx-js/loader next-themes clsx
```

- [ ] **Step 3: Install dev deps**

```bash
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @types/mdx
```

- [ ] **Step 4: Configure basePath in `next.config.ts`**

Replace `next.config.ts` with:

```ts
import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const basePath = "/proxy/option-study";

const nextConfig: NextConfig = {
  basePath,
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  allowedDevOrigins: ["*"],
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
```

- [ ] **Step 5: Add `mdx-components.tsx` at project root**

```tsx
// mdx-components.tsx
import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...components };
}
```

- [ ] **Step 6: Verify build**

```bash
npm run build
```

Expected: Build succeeds with no errors. Output shows `/proxy/option-study` as basePath.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: scaffold Next.js project with MDX + Tailwind"
```

---

### Task 2: Theme, fonts, and global layout

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Create: `app/providers.tsx`
- Create: `components/ThemeToggle.tsx`

- [ ] **Step 1: Update `app/globals.css` with Pretendard + JetBrains Mono + theme tokens**

Replace `app/globals.css` content with:

```css
@import "tailwindcss";
@import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css");
@import url("https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap");

@theme {
  --font-sans: Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;

  --color-bg: oklch(0.99 0 0);
  --color-fg: oklch(0.15 0 0);
  --color-muted: oklch(0.55 0 0);
  --color-card: oklch(0.97 0 0);
  --color-border: oklch(0.9 0 0);
  --color-accent: oklch(0.55 0.2 250);
  --color-success: oklch(0.65 0.18 145);
  --color-danger: oklch(0.6 0.22 25);
}

.dark {
  --color-bg: oklch(0.13 0 0);
  --color-fg: oklch(0.95 0 0);
  --color-muted: oklch(0.65 0 0);
  --color-card: oklch(0.18 0 0);
  --color-border: oklch(0.25 0 0);
  --color-accent: oklch(0.7 0.18 250);
  --color-success: oklch(0.7 0.16 145);
  --color-danger: oklch(0.7 0.2 25);
}

html, body {
  background: var(--color-bg);
  color: var(--color-fg);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  font-feature-settings: "tnum";
}

body {
  padding-bottom: env(safe-area-inset-bottom);
  padding-top: env(safe-area-inset-top);
}

code, pre, .mono {
  font-family: var(--font-mono);
}

/* Mobile thumb-friendly tap targets */
button, [role="slider"], input[type="range"] {
  min-height: 44px;
}
```

- [ ] **Step 2: Create `app/providers.tsx`**

```tsx
"use client";
import { ThemeProvider } from "next-themes";
import { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  );
}
```

- [ ] **Step 3: Update `app/layout.tsx`**

```tsx
import type { Metadata, Viewport } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "크립토 옵션 코스",
  description: "옵션 입문자를 위한 인터랙티브 크립토 옵션 학습",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Create `components/ThemeToggle.tsx`**

```tsx
"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      onClick={() => setTheme(next)}
      aria-label="테마 전환"
      className="px-3 py-2 rounded-lg border border-(--color-border) bg-(--color-card) text-sm"
    >
      {theme === "dark" ? "☀️ 라이트" : "🌙 다크"}
    </button>
  );
}
```

- [ ] **Step 5: Replace `app/page.tsx` with placeholder**

```tsx
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-8 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">크립토 옵션 코스</h1>
        <ThemeToggle />
      </div>
      <p className="text-(--color-muted)">곧 출시됩니다.</p>
    </main>
  );
}
```

- [ ] **Step 6: Run dev server, verify locally**

```bash
npm run dev -- -p 3104 -H 127.0.0.1
```

Open `http://127.0.0.1:3104/proxy/option-study` in browser. Expected: Title "크립토 옵션 코스" with theme toggle. Then Ctrl+C.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: theme provider + Pretendard + global tokens"
```

---

### Task 3: PM2 + v-gateway registration (early deploy smoke test)

**Files:**
- Create: `ecosystem.config.js`
- Modify: `~/.v-gateway/config.json`

- [ ] **Step 1: Create `ecosystem.config.js`**

```js
module.exports = {
  apps: [
    {
      name: "option-study",
      script: "node_modules/.bin/next",
      args: "start -p 3104 -H 127.0.0.1",
      cwd: __dirname,
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
```

- [ ] **Step 2: Build production bundle**

```bash
npm run build
```

Expected: Build succeeds.

- [ ] **Step 3: Register service in v-gateway config**

Edit `~/.v-gateway/config.json` and add to the `services` array (before the closing `]`):

```json
{"name": "option-study", "proxy_port": 3104, "path": "/proxy/option-study", "preserve_prefix": true, "service_url": "/proxy/option-study/"}
```

- [ ] **Step 4: Validate JSON**

```bash
cat ~/.v-gateway/config.json | python3 -m json.tool > /dev/null && echo "JSON valid"
```

Expected: `JSON valid`

- [ ] **Step 5: Start the app via PM2**

```bash
pm2 start ecosystem.config.js
pm2 save
```

Expected: PM2 shows `option-study` online.

- [ ] **Step 6: Restart v-gateway to pick up config change**

```bash
pm2 restart v-gateway
```

- [ ] **Step 7: Smoke test via tailscale URL**

```bash
curl -ksI https://imac.tail6f34d2.ts.net:5000/proxy/option-study/
```

Expected: `HTTP/2 200` (or 307 redirect to trailing slash, then 200).

If 502 or 404: check `pm2 logs option-study --lines 30` and `pm2 logs v-gateway --lines 30`.

- [ ] **Step 8: Commit**

```bash
git add ecosystem.config.js
git commit -m "feat: PM2 ecosystem config for port 3104"
```

---

## Phase 2 — Math Library (TDD)

### Task 4: Black-Scholes pricing

**Files:**
- Create: `lib/blackScholes.ts`
- Create: `lib/blackScholes.test.ts`
- Create: `vitest.config.ts`

- [ ] **Step 1: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    globals: true,
  },
});
```

- [ ] **Step 2: Add test script to `package.json`**

In `package.json` `scripts` section, add:

```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 3: Write failing test `lib/blackScholes.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { bsPrice, normCdf } from "./blackScholes";

describe("normCdf", () => {
  it("returns 0.5 at zero", () => {
    expect(normCdf(0)).toBeCloseTo(0.5, 4);
  });
  it("returns ~0.8413 at 1", () => {
    expect(normCdf(1)).toBeCloseTo(0.8413, 4);
  });
  it("returns ~0.9772 at 2", () => {
    expect(normCdf(2)).toBeCloseTo(0.9772, 4);
  });
});

describe("bsPrice", () => {
  // Reference: textbook example S=100, K=100, T=1, r=0.05, sigma=0.2
  // Call ≈ 10.4506, Put ≈ 5.5735
  it("prices ATM call correctly", () => {
    const c = bsPrice({ type: "call", S: 100, K: 100, T: 1, r: 0.05, sigma: 0.2 });
    expect(c).toBeCloseTo(10.4506, 3);
  });
  it("prices ATM put correctly", () => {
    const p = bsPrice({ type: "put", S: 100, K: 100, T: 1, r: 0.05, sigma: 0.2 });
    expect(p).toBeCloseTo(5.5735, 3);
  });
  it("call price approaches intrinsic at zero vol", () => {
    const c = bsPrice({ type: "call", S: 110, K: 100, T: 1, r: 0, sigma: 0.0001 });
    expect(c).toBeCloseTo(10, 2);
  });
  it("call worth zero deep OTM at expiry", () => {
    const c = bsPrice({ type: "call", S: 50, K: 100, T: 0.0001, r: 0, sigma: 0.2 });
    expect(c).toBeCloseTo(0, 2);
  });
});
```

- [ ] **Step 4: Run test to confirm failure**

```bash
npm test
```

Expected: All tests FAIL with module not found.

- [ ] **Step 5: Implement `lib/blackScholes.ts`**

```ts
export type BSInput = {
  type: "call" | "put";
  S: number;
  K: number;
  T: number;
  r: number;
  sigma: number;
};

// Abramowitz & Stegun 7.1.26 approximation for the standard normal CDF.
export function normCdf(x: number): number {
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x) / Math.SQRT2;
  const t = 1.0 / (1.0 + p * ax);
  const y =
    1.0 -
    ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return 0.5 * (1.0 + sign * y);
}

export function normPdf(x: number): number {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

export function bsPrice({ type, S, K, T, r, sigma }: BSInput): number {
  if (T <= 0) {
    const intrinsic = type === "call" ? Math.max(S - K, 0) : Math.max(K - S, 0);
    return intrinsic;
  }
  const sqrtT = Math.sqrt(T);
  const d1 = (Math.log(S / K) + (r + 0.5 * sigma * sigma) * T) / (sigma * sqrtT);
  const d2 = d1 - sigma * sqrtT;
  if (type === "call") {
    return S * normCdf(d1) - K * Math.exp(-r * T) * normCdf(d2);
  }
  return K * Math.exp(-r * T) * normCdf(-d2) - S * normCdf(-d1);
}
```

- [ ] **Step 6: Run tests to confirm pass**

```bash
npm test
```

Expected: All `bsPrice` and `normCdf` tests PASS.

- [ ] **Step 7: Commit**

```bash
git add lib/blackScholes.ts lib/blackScholes.test.ts vitest.config.ts package.json package-lock.json
git commit -m "feat(math): Black-Scholes pricing"
```

---

### Task 5: Greeks calculation

**Files:**
- Modify: `lib/blackScholes.ts`
- Modify: `lib/blackScholes.test.ts`

- [ ] **Step 1: Add failing tests for Greeks in `lib/blackScholes.test.ts`**

Append to the existing test file:

```ts
import { greeks } from "./blackScholes";

describe("greeks", () => {
  // Reference values for S=100, K=100, T=1, r=0.05, sigma=0.2
  // delta_call ≈ 0.6368, delta_put ≈ -0.3632
  // gamma ≈ 0.01876
  // vega (per 1.00 sigma) ≈ 37.524 → per 1% IV ≈ 0.3752
  // theta_call (annual) ≈ -6.414 → per day ≈ -0.0176
  it("call delta matches reference", () => {
    const g = greeks({ type: "call", S: 100, K: 100, T: 1, r: 0.05, sigma: 0.2 });
    expect(g.delta).toBeCloseTo(0.6368, 3);
  });
  it("put delta matches reference", () => {
    const g = greeks({ type: "put", S: 100, K: 100, T: 1, r: 0.05, sigma: 0.2 });
    expect(g.delta).toBeCloseTo(-0.3632, 3);
  });
  it("gamma matches reference", () => {
    const g = greeks({ type: "call", S: 100, K: 100, T: 1, r: 0.05, sigma: 0.2 });
    expect(g.gamma).toBeCloseTo(0.01876, 4);
  });
  it("vega per 1% IV matches reference", () => {
    const g = greeks({ type: "call", S: 100, K: 100, T: 1, r: 0.05, sigma: 0.2 });
    expect(g.vega).toBeCloseTo(0.3752, 3);
  });
  it("call theta per day is negative and small", () => {
    const g = greeks({ type: "call", S: 100, K: 100, T: 1, r: 0.05, sigma: 0.2 });
    expect(g.theta).toBeLessThan(0);
    expect(g.theta).toBeCloseTo(-0.01757, 3);
  });
});
```

- [ ] **Step 2: Run to confirm failure**

```bash
npm test
```

Expected: Greeks tests FAIL.

- [ ] **Step 3: Append Greeks implementation to `lib/blackScholes.ts`**

```ts
export type Greeks = {
  delta: number;
  gamma: number;
  theta: number; // per day
  vega: number;  // per 1% (0.01) change in sigma
  rho: number;   // per 1% (0.01) change in r
};

export function greeks({ type, S, K, T, r, sigma }: BSInput): Greeks {
  if (T <= 0) {
    return { delta: 0, gamma: 0, theta: 0, vega: 0, rho: 0 };
  }
  const sqrtT = Math.sqrt(T);
  const d1 = (Math.log(S / K) + (r + 0.5 * sigma * sigma) * T) / (sigma * sqrtT);
  const d2 = d1 - sigma * sqrtT;
  const Nd1 = normCdf(d1);
  const Nd2 = normCdf(d2);
  const nd1 = normPdf(d1);

  const delta = type === "call" ? Nd1 : Nd1 - 1;
  const gamma = nd1 / (S * sigma * sqrtT);
  const vegaPerUnit = S * nd1 * sqrtT;            // dPrice/dSigma (sigma in absolute units)
  const vega = vegaPerUnit * 0.01;                 // per 1% IV
  const thetaAnnual =
    type === "call"
      ? -(S * nd1 * sigma) / (2 * sqrtT) - r * K * Math.exp(-r * T) * Nd2
      : -(S * nd1 * sigma) / (2 * sqrtT) + r * K * Math.exp(-r * T) * (1 - Nd2);
  const theta = thetaAnnual / 365;
  const rhoPerUnit =
    type === "call"
      ? K * T * Math.exp(-r * T) * Nd2
      : -K * T * Math.exp(-r * T) * (1 - Nd2);
  const rho = rhoPerUnit * 0.01;

  return { delta, gamma, theta, vega, rho };
}
```

- [ ] **Step 4: Run tests to confirm pass**

```bash
npm test
```

Expected: All tests PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/blackScholes.ts lib/blackScholes.test.ts
git commit -m "feat(math): Greeks (delta/gamma/theta/vega/rho)"
```

---

### Task 6: Strategy / payoff library

**Files:**
- Create: `lib/strategies.ts`
- Create: `lib/strategies.test.ts`

- [ ] **Step 1: Write failing tests `lib/strategies.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import {
  payoffAt,
  payoffCurve,
  STRATEGIES,
  buildStrategy,
  type Strategy,
  type Leg,
} from "./strategies";

describe("payoffAt", () => {
  it("long call: zero below strike, S-K-prem above, minus premium", () => {
    const s: Strategy = {
      id: "lc",
      nameKo: "롱콜",
      legs: [{ type: "call", side: "long", K: 100, premium: 5, qty: 1 }],
      marketView: [{ direction: "bull", vol: "up" }],
    };
    expect(payoffAt(s, 80)).toBeCloseTo(-5);
    expect(payoffAt(s, 100)).toBeCloseTo(-5);
    expect(payoffAt(s, 110)).toBeCloseTo(5);
  });

  it("long put: K-S-prem below, -prem above", () => {
    const s: Strategy = {
      id: "lp",
      nameKo: "롱풋",
      legs: [{ type: "put", side: "long", K: 100, premium: 4, qty: 1 }],
      marketView: [{ direction: "bear", vol: "up" }],
    };
    expect(payoffAt(s, 90)).toBeCloseTo(6);
    expect(payoffAt(s, 100)).toBeCloseTo(-4);
    expect(payoffAt(s, 120)).toBeCloseTo(-4);
  });

  it("bull call spread: capped profit and loss", () => {
    const s: Strategy = {
      id: "bcs",
      nameKo: "불콜스프레드",
      legs: [
        { type: "call", side: "long", K: 100, premium: 5, qty: 1 },
        { type: "call", side: "short", K: 110, premium: 2, qty: 1 },
      ],
      marketView: [{ direction: "bull", vol: "flat" }],
    };
    // Net debit = 3
    expect(payoffAt(s, 90)).toBeCloseTo(-3);
    expect(payoffAt(s, 105)).toBeCloseTo(2);  // 5 - 3
    expect(payoffAt(s, 120)).toBeCloseTo(7);  // 10 - 3
  });

  it("long straddle: max loss at strike", () => {
    const s: Strategy = {
      id: "ls",
      nameKo: "롱스트래들",
      legs: [
        { type: "call", side: "long", K: 100, premium: 5, qty: 1 },
        { type: "put", side: "long", K: 100, premium: 5, qty: 1 },
      ],
      marketView: [{ direction: "neutral", vol: "up" }],
    };
    expect(payoffAt(s, 100)).toBeCloseTo(-10);
    expect(payoffAt(s, 120)).toBeCloseTo(10);
    expect(payoffAt(s, 80)).toBeCloseTo(10);
  });
});

describe("payoffCurve", () => {
  it("returns evenly spaced points", () => {
    const s: Strategy = {
      id: "lc",
      nameKo: "롱콜",
      legs: [{ type: "call", side: "long", K: 100, premium: 5, qty: 1 }],
      marketView: [{ direction: "bull", vol: "up" }],
    };
    const curve = payoffCurve(s, [80, 120], 5);
    expect(curve).toHaveLength(5);
    expect(curve[0].x).toBe(80);
    expect(curve[4].x).toBe(120);
  });
});

describe("STRATEGIES catalog", () => {
  it("contains required strategy ids", () => {
    const ids = STRATEGIES.map((s) => s.id);
    expect(ids).toContain("long_call");
    expect(ids).toContain("long_put");
    expect(ids).toContain("covered_call");
    expect(ids).toContain("protective_put");
    expect(ids).toContain("bull_call_spread");
    expect(ids).toContain("bear_put_spread");
    expect(ids).toContain("long_straddle");
    expect(ids).toContain("short_straddle");
    expect(ids).toContain("iron_condor");
    expect(ids).toContain("long_butterfly");
  });
});

describe("buildStrategy", () => {
  it("builds a long_call with sane defaults at given spot", () => {
    const s = buildStrategy("long_call", { spot: 100, premium: 5 });
    expect(s.legs).toHaveLength(1);
    expect(s.legs[0].K).toBeCloseTo(100, 0);
  });
});
```

- [ ] **Step 2: Run to confirm failure**

```bash
npm test
```

Expected: Tests FAIL.

- [ ] **Step 3: Implement `lib/strategies.ts`**

```ts
export type OptionType = "call" | "put";
export type Side = "long" | "short";
export type Direction = "bull" | "bear" | "neutral";
export type VolView = "up" | "flat" | "down";

export type Leg = {
  type: OptionType | "spot";
  side: Side;
  K: number;       // ignored for spot
  premium: number; // for spot, this is the entry price
  qty: number;
};

export type StrategyMeta = {
  id: string;
  nameKo: string;
  marketView: { direction: Direction; vol: VolView }[];
  description?: string;
};

export type Strategy = StrategyMeta & {
  legs: Leg[];
};

function legPayoff(leg: Leg, ST: number): number {
  const sign = leg.side === "long" ? 1 : -1;
  if (leg.type === "spot") {
    return sign * (ST - leg.premium) * leg.qty;
  }
  const intrinsic =
    leg.type === "call" ? Math.max(ST - leg.K, 0) : Math.max(leg.K - ST, 0);
  return sign * (intrinsic - leg.premium) * leg.qty;
}

export function payoffAt(strategy: Strategy, ST: number): number {
  return strategy.legs.reduce((acc, leg) => acc + legPayoff(leg, ST), 0);
}

export function payoffCurve(
  strategy: Strategy,
  range: [number, number],
  steps = 100
): { x: number; y: number }[] {
  const [lo, hi] = range;
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < steps; i++) {
    const x = lo + ((hi - lo) * i) / (steps - 1);
    out.push({ x, y: payoffAt(strategy, x) });
  }
  return out;
}

// Catalog of canonical strategies. K and premium are placeholders;
// buildStrategy() instantiates them at a chosen spot price.
export const STRATEGIES: StrategyMeta[] = [
  { id: "long_call", nameKo: "롱콜 (Long Call)", marketView: [{ direction: "bull", vol: "up" }] },
  { id: "long_put", nameKo: "롱풋 (Long Put)", marketView: [{ direction: "bear", vol: "up" }] },
  { id: "short_call", nameKo: "숏콜 (Short Call)", marketView: [{ direction: "bear", vol: "down" }] },
  { id: "short_put", nameKo: "숏풋 (Short Put)", marketView: [{ direction: "bull", vol: "down" }, { direction: "bull", vol: "flat" }] },
  { id: "covered_call", nameKo: "커버드콜 (Covered Call)", marketView: [{ direction: "bull", vol: "down" }, { direction: "bull", vol: "flat" }] },
  { id: "protective_put", nameKo: "프로텍티브풋 (Protective Put)", marketView: [{ direction: "bull", vol: "up" }] },
  { id: "bull_call_spread", nameKo: "불 콜 스프레드", marketView: [{ direction: "bull", vol: "up" }, { direction: "bull", vol: "flat" }] },
  { id: "bear_put_spread", nameKo: "베어 풋 스프레드", marketView: [{ direction: "bear", vol: "up" }, { direction: "bear", vol: "flat" }] },
  { id: "bull_put_spread", nameKo: "불 풋 스프레드 (크레딧)", marketView: [{ direction: "bull", vol: "down" }] },
  { id: "bear_call_spread", nameKo: "베어 콜 스프레드 (크레딧)", marketView: [{ direction: "bear", vol: "down" }] },
  { id: "long_straddle", nameKo: "롱 스트래들", marketView: [{ direction: "neutral", vol: "up" }] },
  { id: "short_straddle", nameKo: "숏 스트래들", marketView: [{ direction: "neutral", vol: "down" }] },
  { id: "long_strangle", nameKo: "롱 스트랭글", marketView: [{ direction: "neutral", vol: "up" }] },
  { id: "iron_condor", nameKo: "아이언 콘도르", marketView: [{ direction: "neutral", vol: "down" }, { direction: "neutral", vol: "flat" }] },
  { id: "long_butterfly", nameKo: "롱 버터플라이", marketView: [{ direction: "neutral", vol: "down" }] },
];

export type BuildOpts = {
  spot: number;
  premium?: number;
  width?: number; // for spreads
};

export function buildStrategy(id: string, opts: BuildOpts): Strategy {
  const meta = STRATEGIES.find((s) => s.id === id);
  if (!meta) throw new Error(`unknown strategy: ${id}`);
  const spot = opts.spot;
  const prem = opts.premium ?? Math.round(spot * 0.05);
  const w = opts.width ?? Math.round(spot * 0.05);
  const legs: Leg[] = [];

  switch (id) {
    case "long_call":
      legs.push({ type: "call", side: "long", K: spot, premium: prem, qty: 1 });
      break;
    case "long_put":
      legs.push({ type: "put", side: "long", K: spot, premium: prem, qty: 1 });
      break;
    case "short_call":
      legs.push({ type: "call", side: "short", K: spot, premium: prem, qty: 1 });
      break;
    case "short_put":
      legs.push({ type: "put", side: "short", K: spot, premium: prem, qty: 1 });
      break;
    case "covered_call":
      legs.push({ type: "spot", side: "long", K: 0, premium: spot, qty: 1 });
      legs.push({ type: "call", side: "short", K: spot + w, premium: prem * 0.5, qty: 1 });
      break;
    case "protective_put":
      legs.push({ type: "spot", side: "long", K: 0, premium: spot, qty: 1 });
      legs.push({ type: "put", side: "long", K: spot - w, premium: prem * 0.6, qty: 1 });
      break;
    case "bull_call_spread":
      legs.push({ type: "call", side: "long", K: spot, premium: prem, qty: 1 });
      legs.push({ type: "call", side: "short", K: spot + w, premium: prem * 0.5, qty: 1 });
      break;
    case "bear_put_spread":
      legs.push({ type: "put", side: "long", K: spot, premium: prem, qty: 1 });
      legs.push({ type: "put", side: "short", K: spot - w, premium: prem * 0.5, qty: 1 });
      break;
    case "bull_put_spread":
      legs.push({ type: "put", side: "short", K: spot, premium: prem, qty: 1 });
      legs.push({ type: "put", side: "long", K: spot - w, premium: prem * 0.5, qty: 1 });
      break;
    case "bear_call_spread":
      legs.push({ type: "call", side: "short", K: spot, premium: prem, qty: 1 });
      legs.push({ type: "call", side: "long", K: spot + w, premium: prem * 0.5, qty: 1 });
      break;
    case "long_straddle":
      legs.push({ type: "call", side: "long", K: spot, premium: prem, qty: 1 });
      legs.push({ type: "put", side: "long", K: spot, premium: prem, qty: 1 });
      break;
    case "short_straddle":
      legs.push({ type: "call", side: "short", K: spot, premium: prem, qty: 1 });
      legs.push({ type: "put", side: "short", K: spot, premium: prem, qty: 1 });
      break;
    case "long_strangle":
      legs.push({ type: "call", side: "long", K: spot + w, premium: prem * 0.6, qty: 1 });
      legs.push({ type: "put", side: "long", K: spot - w, premium: prem * 0.6, qty: 1 });
      break;
    case "iron_condor":
      legs.push({ type: "put", side: "long", K: spot - 2 * w, premium: prem * 0.3, qty: 1 });
      legs.push({ type: "put", side: "short", K: spot - w, premium: prem * 0.5, qty: 1 });
      legs.push({ type: "call", side: "short", K: spot + w, premium: prem * 0.5, qty: 1 });
      legs.push({ type: "call", side: "long", K: spot + 2 * w, premium: prem * 0.3, qty: 1 });
      break;
    case "long_butterfly":
      legs.push({ type: "call", side: "long", K: spot - w, premium: prem * 1.2, qty: 1 });
      legs.push({ type: "call", side: "short", K: spot, premium: prem, qty: 2 });
      legs.push({ type: "call", side: "long", K: spot + w, premium: prem * 0.5, qty: 1 });
      break;
    default:
      throw new Error(`build not implemented: ${id}`);
  }

  return { ...meta, legs };
}

export function recommend(direction: Direction, vol: VolView): StrategyMeta[] {
  return STRATEGIES.filter((s) =>
    s.marketView.some((v) => v.direction === direction && v.vol === vol)
  );
}
```

- [ ] **Step 4: Run tests to confirm pass**

```bash
npm test
```

Expected: All tests PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/strategies.ts lib/strategies.test.ts
git commit -m "feat(math): strategy catalog and payoff calculator"
```

---

### Task 7: localStorage progress wrapper

**Files:**
- Create: `lib/progress.ts`
- Create: `lib/progress.test.ts`

- [ ] **Step 1: Configure jsdom env for progress test**

In `vitest.config.ts`, change `environment: "node"` to:

```ts
environmentMatchGlobs: [
  ["lib/progress.test.ts", "jsdom"],
],
```

Final `vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    environmentMatchGlobs: [["lib/progress.test.ts", "jsdom"]],
    globals: true,
  },
});
```

- [ ] **Step 2: Write failing test `lib/progress.test.ts`**

```ts
// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from "vitest";
import {
  loadProgress,
  saveProgress,
  markRead,
  markSimulator,
  saveQuiz,
  isModuleComplete,
  resetProgress,
  TOTAL_MODULES,
} from "./progress";

beforeEach(() => {
  localStorage.clear();
});

describe("progress", () => {
  it("loads default empty progress", () => {
    const p = loadProgress();
    expect(p.modules).toEqual({});
    expect(p.preferences.theme).toBe("system");
  });

  it("markRead persists across loads", () => {
    markRead(1);
    const p = loadProgress();
    expect(p.modules[1].readTheory).toBe(true);
  });

  it("isModuleComplete requires all three signals + 80 score", () => {
    expect(isModuleComplete(1)).toBe(false);
    markRead(1);
    markSimulator(1);
    saveQuiz(1, 70);
    expect(isModuleComplete(1)).toBe(false);
    saveQuiz(1, 90);
    expect(isModuleComplete(1)).toBe(true);
  });

  it("TOTAL_MODULES is 10", () => {
    expect(TOTAL_MODULES).toBe(10);
  });

  it("resetProgress clears modules", () => {
    markRead(1);
    resetProgress();
    expect(loadProgress().modules).toEqual({});
  });

  it("saveProgress merges and preserves theme", () => {
    saveProgress({ preferences: { theme: "dark" } });
    expect(loadProgress().preferences.theme).toBe("dark");
    markRead(1);
    expect(loadProgress().preferences.theme).toBe("dark");
  });
});
```

- [ ] **Step 3: Run to confirm failure**

```bash
npm test
```

Expected: FAIL.

- [ ] **Step 4: Implement `lib/progress.ts`**

```ts
export const TOTAL_MODULES = 10;
const KEY = "option-study:progress:v1";

export type ModuleProgress = {
  readTheory: boolean;
  usedSimulator: boolean;
  quizScore: number;
  completedAt: string | null;
};

export type Progress = {
  modules: Record<number, ModuleProgress>;
  preferences: {
    theme: "light" | "dark" | "system";
  };
};

const DEFAULT: Progress = {
  modules: {},
  preferences: { theme: "system" },
};

function defaultModule(): ModuleProgress {
  return { readTheory: false, usedSimulator: false, quizScore: 0, completedAt: null };
}

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadProgress(): Progress {
  if (!isBrowser()) return structuredClone(DEFAULT);
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULT);
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return {
      modules: parsed.modules ?? {},
      preferences: { theme: parsed.preferences?.theme ?? "system" },
    };
  } catch {
    return structuredClone(DEFAULT);
  }
}

export function saveProgress(patch: Partial<Progress>): void {
  if (!isBrowser()) return;
  const cur = loadProgress();
  const next: Progress = {
    modules: { ...cur.modules, ...(patch.modules ?? {}) },
    preferences: { ...cur.preferences, ...(patch.preferences ?? {}) },
  };
  localStorage.setItem(KEY, JSON.stringify(next));
}

function updateModule(id: number, fn: (m: ModuleProgress) => ModuleProgress) {
  const cur = loadProgress();
  const m = cur.modules[id] ?? defaultModule();
  const updated = fn(m);
  saveProgress({ modules: { [id]: updated } as Record<number, ModuleProgress> });
}

export function markRead(id: number) {
  updateModule(id, (m) => ({ ...m, readTheory: true, completedAt: maybeComplete({ ...m, readTheory: true }) }));
}

export function markSimulator(id: number) {
  updateModule(id, (m) => ({ ...m, usedSimulator: true, completedAt: maybeComplete({ ...m, usedSimulator: true }) }));
}

export function saveQuiz(id: number, score: number) {
  updateModule(id, (m) => {
    const next = { ...m, quizScore: Math.max(m.quizScore, score) };
    return { ...next, completedAt: maybeComplete(next) };
  });
}

function maybeComplete(m: ModuleProgress): string | null {
  if (m.readTheory && m.usedSimulator && m.quizScore >= 80) {
    return m.completedAt ?? new Date().toISOString();
  }
  return m.completedAt;
}

export function isModuleComplete(id: number): boolean {
  const m = loadProgress().modules[id];
  if (!m) return false;
  return m.readTheory && m.usedSimulator && m.quizScore >= 80;
}

export function completedCount(): number {
  let n = 0;
  for (let i = 1; i <= TOTAL_MODULES; i++) if (isModuleComplete(i)) n++;
  return n;
}

export function resetProgress(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(KEY);
}
```

- [ ] **Step 5: Run tests to confirm pass**

```bash
npm test
```

Expected: All tests PASS.

- [ ] **Step 6: Commit**

```bash
git add lib/progress.ts lib/progress.test.ts vitest.config.ts
git commit -m "feat(progress): localStorage progress tracker"
```

---

## Phase 3 — Reusable Components

### Task 8: PayoffChart component

**Files:**
- Create: `components/PayoffChart.tsx`

- [ ] **Step 1: Create `components/PayoffChart.tsx`**

```tsx
"use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { type Strategy, payoffCurve } from "@/lib/strategies";

type Props = {
  strategy: Strategy;
  range?: [number, number];
  spot?: number;
  height?: number;
};

export function PayoffChart({ strategy, range, spot, height = 240 }: Props) {
  const r: [number, number] =
    range ?? (spot ? [spot * 0.7, spot * 1.3] : [80, 120]);
  const data = payoffCurve(strategy, r, 81);

  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 4" />
          <XAxis
            dataKey="x"
            tick={{ fontSize: 11, fill: "var(--color-muted)" }}
            tickFormatter={(v) => Math.round(v).toString()}
            domain={r}
            type="number"
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--color-muted)" }}
            tickFormatter={(v) => v.toFixed(0)}
          />
          <Tooltip
            contentStyle={{
              background: "var(--color-card)",
              border: "1px solid var(--color-border)",
              borderRadius: 8,
              fontSize: 12,
            }}
            formatter={(v: number) => v.toFixed(2)}
            labelFormatter={(l: number) => `만기가: ${l.toFixed(0)}`}
          />
          <ReferenceLine y={0} stroke="var(--color-muted)" strokeDasharray="3 3" />
          {spot ? (
            <ReferenceLine
              x={spot}
              stroke="var(--color-accent)"
              strokeDasharray="3 3"
              label={{ value: "현재가", fontSize: 10, fill: "var(--color-accent)" }}
            />
          ) : null}
          <Line
            type="monotone"
            dataKey="y"
            stroke="var(--color-accent)"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
npm run build
```

Expected: Build succeeds with no type errors.

- [ ] **Step 3: Commit**

```bash
git add components/PayoffChart.tsx
git commit -m "feat(ui): PayoffChart component"
```

---

### Task 9: GreeksDashboard component

**Files:**
- Create: `components/GreeksDashboard.tsx`

- [ ] **Step 1: Create `components/GreeksDashboard.tsx`**

```tsx
"use client";
import { greeks, bsPrice, type BSInput } from "@/lib/blackScholes";
import { useState } from "react";
import { useEffect } from "react";
import { markSimulator } from "@/lib/progress";

type Props = {
  initial?: Partial<BSInput>;
  moduleId?: number;
};

export function GreeksDashboard({ initial = {}, moduleId }: Props) {
  const [type, setType] = useState<"call" | "put">(initial.type ?? "call");
  const [S, setS] = useState(initial.S ?? 100);
  const [K, setK] = useState(initial.K ?? 100);
  const [days, setDays] = useState(Math.round((initial.T ?? 0.25) * 365));
  const [sigmaPct, setSigmaPct] = useState(Math.round((initial.sigma ?? 0.7) * 100));
  const [r] = useState(initial.r ?? 0.04);

  const T = Math.max(days, 1) / 365;
  const sigma = sigmaPct / 100;

  const price = bsPrice({ type, S, K, T, r, sigma });
  const g = greeks({ type, S, K, T, r, sigma });

  useEffect(() => {
    if (moduleId) markSimulator(moduleId);
  }, [moduleId]);

  return (
    <div className="bg-(--color-card) border border-(--color-border) rounded-xl p-4 my-4">
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => setType("call")}
          className={`flex-1 py-2 rounded-lg text-sm ${type === "call" ? "bg-(--color-accent) text-white" : "bg-(--color-bg)"}`}
        >
          콜 (Call)
        </button>
        <button
          onClick={() => setType("put")}
          className={`flex-1 py-2 rounded-lg text-sm ${type === "put" ? "bg-(--color-accent) text-white" : "bg-(--color-bg)"}`}
        >
          풋 (Put)
        </button>
      </div>

      <SliderRow label="현재가 (S)" value={S} min={50} max={150} step={1} onChange={setS} suffix="" />
      <SliderRow label="행사가 (K)" value={K} min={50} max={150} step={1} onChange={setK} suffix="" />
      <SliderRow label="만기 (일)" value={days} min={1} max={365} step={1} onChange={setDays} suffix="d" />
      <SliderRow label="IV (%)" value={sigmaPct} min={10} max={200} step={1} onChange={setSigmaPct} suffix="%" />

      <div className="grid grid-cols-2 gap-2 mt-4 text-sm">
        <Tile label="가격" value={price.toFixed(2)} highlight />
        <Tile label="델타" value={g.delta.toFixed(3)} />
        <Tile label="감마" value={g.gamma.toFixed(4)} />
        <Tile label="세타 (일)" value={g.theta.toFixed(3)} />
        <Tile label="베가 (1%)" value={g.vega.toFixed(3)} />
        <Tile label="로 (1%)" value={g.rho.toFixed(3)} />
      </div>
    </div>
  );
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  onChange,
  suffix,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  suffix: string;
}) {
  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-(--color-muted)">{label}</span>
        <span className="mono font-medium">
          {value}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-(--color-accent)"
      />
    </div>
  );
}

function Tile({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div
      className={`px-3 py-2 rounded-lg ${highlight ? "bg-(--color-accent) text-white" : "bg-(--color-bg) border border-(--color-border)"}`}
    >
      <div className="text-[10px] opacity-80">{label}</div>
      <div className="mono font-medium">{value}</div>
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
npm run build
```

Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add components/GreeksDashboard.tsx
git commit -m "feat(ui): GreeksDashboard with sliders"
```

---

### Task 10: Quiz component

**Files:**
- Create: `components/Quiz.tsx`

- [ ] **Step 1: Create `components/Quiz.tsx`**

```tsx
"use client";
import { useState } from "react";
import { saveQuiz } from "@/lib/progress";

export type QuizQuestion = {
  q: string;
  options: string[];
  answerIndex: number;
  explain?: string;
};

type Props = {
  moduleId: number;
  questions: QuizQuestion[];
};

export function Quiz({ moduleId, questions }: Props) {
  const [picks, setPicks] = useState<(number | null)[]>(questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const correct = picks.reduce(
    (acc, p, i) => acc + (p === questions[i].answerIndex ? 1 : 0),
    0
  );
  const score = Math.round((correct / questions.length) * 100);

  function submit() {
    setSubmitted(true);
    saveQuiz(moduleId, score);
  }

  return (
    <section className="my-6 bg-(--color-card) border border-(--color-border) rounded-xl p-4">
      <h3 className="font-semibold mb-3">📝 이해도 체크</h3>
      <ol className="space-y-4">
        {questions.map((q, i) => (
          <li key={i}>
            <p className="mb-2 font-medium">
              {i + 1}. {q.q}
            </p>
            <div className="grid gap-2">
              {q.options.map((opt, j) => {
                const picked = picks[i] === j;
                const isAnswer = j === q.answerIndex;
                const cls = !submitted
                  ? picked
                    ? "border-(--color-accent) bg-(--color-accent)/10"
                    : "border-(--color-border)"
                  : isAnswer
                  ? "border-(--color-success) bg-(--color-success)/10"
                  : picked
                  ? "border-(--color-danger) bg-(--color-danger)/10"
                  : "border-(--color-border)";
                return (
                  <button
                    key={j}
                    onClick={() => {
                      if (submitted) return;
                      const next = [...picks];
                      next[i] = j;
                      setPicks(next);
                    }}
                    className={`text-left text-sm px-3 py-2 rounded-lg border ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {submitted && q.explain ? (
              <p className="text-xs text-(--color-muted) mt-2">💡 {q.explain}</p>
            ) : null}
          </li>
        ))}
      </ol>
      {!submitted ? (
        <button
          onClick={submit}
          disabled={picks.some((p) => p === null)}
          className="mt-4 w-full py-3 rounded-lg bg-(--color-accent) text-white disabled:opacity-40"
        >
          제출
        </button>
      ) : (
        <div className="mt-4 text-center">
          <div className="text-2xl font-bold">{score}점</div>
          <div className="text-sm text-(--color-muted)">
            {score >= 80 ? "✅ 모듈 통과!" : "80점 이상이 필요합니다. 다시 시도하려면 새로고침하세요."}
          </div>
        </div>
      )}
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
npm run build
```

Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add components/Quiz.tsx
git commit -m "feat(ui): Quiz component"
```

---

### Task 11: ProgressTracker component

**Files:**
- Create: `components/ProgressTracker.tsx`

- [ ] **Step 1: Create `components/ProgressTracker.tsx`**

```tsx
"use client";
import { useEffect, useState } from "react";
import { completedCount, TOTAL_MODULES } from "@/lib/progress";

export function ProgressTracker() {
  const [done, setDone] = useState(0);

  useEffect(() => {
    setDone(completedCount());
    const onStorage = () => setDone(completedCount());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const pct = (done / TOTAL_MODULES) * 100;

  return (
    <div className="my-4">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-(--color-muted)">학습 진도</span>
        <span className="mono font-medium">
          {done} / {TOTAL_MODULES}
        </span>
      </div>
      <div className="w-full h-2 bg-(--color-card) rounded-full overflow-hidden">
        <div
          className="h-full bg-(--color-accent) transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
npm run build
```

Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add components/ProgressTracker.tsx
git commit -m "feat(ui): ProgressTracker"
```

---

### Task 12: StrategyCard + StrategyMatrix

**Files:**
- Create: `components/StrategyCard.tsx`
- Create: `components/StrategyMatrix.tsx`

- [ ] **Step 1: Create `components/StrategyCard.tsx`**

```tsx
"use client";
import { useMemo, useState } from "react";
import { buildStrategy, payoffAt, type StrategyMeta } from "@/lib/strategies";
import { PayoffChart } from "./PayoffChart";

type Props = {
  meta: StrategyMeta;
  spot: number;
  defaultOpen?: boolean;
};

export function StrategyCard({ meta, spot, defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen);
  const [width, setWidth] = useState(Math.round(spot * 0.05));
  const strategy = useMemo(
    () => buildStrategy(meta.id, { spot, width }),
    [meta.id, spot, width]
  );

  const range: [number, number] = [spot * 0.7, spot * 1.3];
  const samplePoints = [range[0], spot, range[1]].map((x) => ({
    x,
    y: payoffAt(strategy, x),
  }));
  const maxProfit = Math.max(...samplePoints.map((p) => p.y));
  const maxLoss = Math.min(...samplePoints.map((p) => p.y));

  return (
    <article className="border border-(--color-border) rounded-xl bg-(--color-card) overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-4 flex justify-between items-center"
      >
        <span className="font-semibold">{meta.nameKo}</span>
        <span className="text-(--color-muted) text-sm">{open ? "▲" : "▼"}</span>
      </button>
      {open ? (
        <div className="px-4 pb-4">
          <PayoffChart strategy={strategy} spot={spot} height={200} />
          <div className="grid grid-cols-2 gap-2 my-3 text-sm">
            <div className="px-3 py-2 rounded-lg bg-(--color-bg) border border-(--color-border)">
              <div className="text-[10px] text-(--color-muted)">샘플 최대 이익</div>
              <div className="mono text-(--color-success)">
                {maxProfit > 1e6 ? "무한대" : maxProfit.toFixed(2)}
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-(--color-bg) border border-(--color-border)">
              <div className="text-[10px] text-(--color-muted)">샘플 최대 손실</div>
              <div className="mono text-(--color-danger)">{maxLoss.toFixed(2)}</div>
            </div>
          </div>
          <div className="mb-2">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-(--color-muted)">스프레드 폭</span>
              <span className="mono">{width}</span>
            </div>
            <input
              type="range"
              min={Math.round(spot * 0.02)}
              max={Math.round(spot * 0.2)}
              step={1}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="w-full accent-(--color-accent)"
            />
          </div>
          <div className="mt-3">
            <p className="text-xs font-medium text-(--color-muted) mb-1">구성 다리</p>
            <ul className="space-y-1 text-xs mono">
              {strategy.legs.map((leg, i) => (
                <li key={i}>
                  {leg.side === "long" ? "🟢 매수" : "🔴 매도"} ·{" "}
                  {leg.type === "spot" ? "현물" : leg.type === "call" ? "콜" : "풋"}
                  {leg.type !== "spot" ? ` K=${leg.K}` : ` 진입가=${leg.premium}`}
                  {leg.qty > 1 ? ` ×${leg.qty}` : ""}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </article>
  );
}
```

- [ ] **Step 2: Create `components/StrategyMatrix.tsx`**

```tsx
"use client";
import { useState } from "react";
import { recommend, type Direction, type VolView } from "@/lib/strategies";
import { StrategyCard } from "./StrategyCard";

const DIRECTIONS: { id: Direction; label: string }[] = [
  { id: "bull", label: "강세 ↑" },
  { id: "neutral", label: "횡보 →" },
  { id: "bear", label: "약세 ↓" },
];
const VOLS: { id: VolView; label: string }[] = [
  { id: "up", label: "변동성 ↑" },
  { id: "flat", label: "변동성 →" },
  { id: "down", label: "변동성 ↓" },
];

export function StrategyMatrix({ spot = 100 }: { spot?: number }) {
  const [direction, setDirection] = useState<Direction | null>(null);
  const [vol, setVol] = useState<VolView | null>(null);

  const recs = direction && vol ? recommend(direction, vol) : [];

  return (
    <div className="my-4">
      <div className="grid grid-cols-3 gap-2 mb-3">
        <span className="text-xs text-(--color-muted) py-2">방향성</span>
        {DIRECTIONS.map((d) => (
          <button
            key={d.id}
            onClick={() => setDirection(d.id)}
            className={`py-2 rounded-lg text-sm border ${
              direction === d.id
                ? "border-(--color-accent) bg-(--color-accent)/10 text-(--color-accent)"
                : "border-(--color-border)"
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 mb-4">
        <span className="text-xs text-(--color-muted) py-2">변동성 전망</span>
        {VOLS.map((v) => (
          <button
            key={v.id}
            onClick={() => setVol(v.id)}
            className={`py-2 rounded-lg text-sm border ${
              vol === v.id
                ? "border-(--color-accent) bg-(--color-accent)/10 text-(--color-accent)"
                : "border-(--color-border)"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      {direction && vol ? (
        recs.length === 0 ? (
          <p className="text-sm text-(--color-muted) text-center py-6">
            추천 전략이 없습니다. 다른 조합을 선택해보세요.
          </p>
        ) : (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold">
              추천 전략 {recs.length}개 — 카드를 눌러 펼쳐보세요
            </h4>
            {recs.map((meta) => (
              <StrategyCard key={meta.id} meta={meta} spot={spot} />
            ))}
          </div>
        )
      ) : (
        <p className="text-sm text-(--color-muted) text-center py-6">
          위에서 방향성과 변동성 전망을 선택하세요.
        </p>
      )}
    </div>
  );
}
```

- [ ] **Step 3: Verify build**

```bash
npm run build
```

Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add components/StrategyCard.tsx components/StrategyMatrix.tsx
git commit -m "feat(ui): StrategyCard + StrategyMatrix"
```

---

### Task 13: Module navigation footer

**Files:**
- Create: `components/ModuleNav.tsx`

- [ ] **Step 1: Create `components/ModuleNav.tsx`**

```tsx
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { markRead, isModuleComplete, TOTAL_MODULES } from "@/lib/progress";

type Props = {
  current: number;
};

export function ModuleNav({ current }: Props) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    markRead(current);
    setDone(isModuleComplete(current));
  }, [current]);

  const prev = current > 1 ? current - 1 : null;
  const next = current < TOTAL_MODULES ? current + 1 : null;

  return (
    <nav className="sticky bottom-0 left-0 right-0 -mx-6 px-6 py-3 bg-(--color-bg)/95 backdrop-blur border-t border-(--color-border) flex justify-between items-center"
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 12px)" }}>
      {prev ? (
        <Link href={`/learn/${prev}`} className="text-sm text-(--color-accent)">
          ← 이전
        </Link>
      ) : (
        <span />
      )}
      <span className="text-xs text-(--color-muted)">
        {current} / {TOTAL_MODULES} {done ? "✅" : ""}
      </span>
      {next ? (
        <Link href={`/learn/${next}`} className="text-sm text-(--color-accent)">
          다음 →
        </Link>
      ) : (
        <Link href={`/playground/strategy`} className="text-sm text-(--color-accent)">
          전략 도구로 →
        </Link>
      )}
    </nav>
  );
}
```

- [ ] **Step 2: Build verify**

```bash
npm run build
```

Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add components/ModuleNav.tsx
git commit -m "feat(ui): ModuleNav footer"
```

---

## Phase 4 — Pages & Content

### Task 14: Home page (roadmap)

**Files:**
- Create: `lib/modules.ts`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create `lib/modules.ts`**

```ts
export type ModuleInfo = {
  id: number;
  titleKo: string;
  summaryKo: string;
  emoji: string;
};

export const MODULES: ModuleInfo[] = [
  { id: 1, titleKo: "옵션 기초", summaryKo: "Call/Put, 행사가, 만기, 프리미엄", emoji: "🎯" },
  { id: 2, titleKo: "페이로프 이해", summaryKo: "손익 다이어그램과 손익분기점", emoji: "📈" },
  { id: 3, titleKo: "옵션 가격 결정", summaryKo: "내재가치 vs 시간가치, IV", emoji: "💵" },
  { id: 4, titleKo: "그릭스", summaryKo: "델타·감마·세타·베가의 직관", emoji: "🔬" },
  { id: 5, titleKo: "단순 전략", summaryKo: "롱콜/롱풋, 커버드콜, 프로텍티브풋", emoji: "🧱" },
  { id: 6, titleKo: "스프레드", summaryKo: "수직/캘린더 스프레드", emoji: "↔️" },
  { id: 7, titleKo: "변동성 전략", summaryKo: "스트래들, 콘도르, 버터플라이", emoji: "🌪️" },
  { id: 8, titleKo: "시장상황 → 전략", summaryKo: "방향성 × 변동성 매트릭스 (핵심)", emoji: "🧭" },
  { id: 9, titleKo: "크립토 옵션 실전", summaryKo: "BTC/ETH 변동성, IV 스큐, 만기 이벤트", emoji: "🪙" },
  { id: 10, titleKo: "거래소별 차이 (부록)", summaryKo: "Deribit 인버스 vs USDT 리니어", emoji: "🏦" },
];
```

- [ ] **Step 2: Replace `app/page.tsx`**

```tsx
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ProgressTracker } from "@/components/ProgressTracker";
import { MODULES } from "@/lib/modules";
import { isModuleComplete } from "@/lib/progress";

export default function Home() {
  const [completed, setCompleted] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const next: Record<number, boolean> = {};
    MODULES.forEach((m) => (next[m.id] = isModuleComplete(m.id)));
    setCompleted(next);
  }, []);

  return (
    <main className="min-h-screen px-6 py-8 max-w-2xl mx-auto pb-24">
      <header className="flex justify-between items-center mb-3">
        <h1 className="text-2xl font-bold">크립토 옵션 코스</h1>
        <ThemeToggle />
      </header>
      <p className="text-sm text-(--color-muted) mb-1">
        옵션을 처음 접하는 분을 위한 인터랙티브 학습
      </p>
      <p className="text-xs text-(--color-muted) mb-6">
        BTC/ETH 옵션 · USDT 리니어 기준 · 한국어
      </p>

      <ProgressTracker />

      <section className="mt-6 grid gap-3">
        {MODULES.map((m) => (
          <Link
            key={m.id}
            href={`/learn/${m.id}`}
            className="block p-4 rounded-xl bg-(--color-card) border border-(--color-border) hover:border-(--color-accent) transition-colors"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{m.emoji}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-(--color-muted) mono">#{String(m.id).padStart(2, "0")}</span>
                  <span className="font-semibold">{m.titleKo}</span>
                  {completed[m.id] ? <span className="text-(--color-success) text-xs">✅</span> : null}
                </div>
                <p className="text-sm text-(--color-muted) mt-1">{m.summaryKo}</p>
              </div>
            </div>
          </Link>
        ))}
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold mb-3">🛠️ Playground</h2>
        <div className="grid gap-3">
          <Link href="/playground/payoff" className="block p-3 rounded-xl bg-(--color-card) border border-(--color-border)">
            📊 페이로프 빌더
          </Link>
          <Link href="/playground/greeks" className="block p-3 rounded-xl bg-(--color-card) border border-(--color-border)">
            🔬 그릭스 시뮬레이터
          </Link>
          <Link href="/playground/strategy" className="block p-3 rounded-xl bg-(--color-card) border border-(--color-border)">
            🧭 전략 의사결정 도구
          </Link>
          <Link href="/cheatsheet" className="block p-3 rounded-xl bg-(--color-card) border border-(--color-border)">
            📋 한 페이지 치트시트
          </Link>
        </div>
      </section>
    </main>
  );
}
```

- [ ] **Step 3: Build + dev preview**

```bash
npm run build
```

Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx lib/modules.ts
git commit -m "feat(home): roadmap with progress"
```

---

### Task 15: Module page route + MDX wiring

**Files:**
- Create: `app/learn/[id]/page.tsx`
- Create: `app/learn/[id]/layout.tsx`

- [ ] **Step 1: Create `app/learn/[id]/layout.tsx`**

```tsx
import { ThemeToggle } from "@/components/ThemeToggle";
import Link from "next/link";

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen px-6 py-6 max-w-2xl mx-auto">
      <header className="flex justify-between items-center mb-4">
        <Link href="/" className="text-sm text-(--color-muted)">← 홈</Link>
        <ThemeToggle />
      </header>
      {children}
    </main>
  );
}
```

- [ ] **Step 2: Create `app/learn/[id]/page.tsx`**

```tsx
import { notFound } from "next/navigation";
import { ModuleNav } from "@/components/ModuleNav";
import { MODULES } from "@/lib/modules";

const loaders: Record<number, () => Promise<{ default: React.ComponentType }>> = {
  1: () => import("@/content/modules/01-basics.mdx"),
  2: () => import("@/content/modules/02-payoff.mdx"),
  3: () => import("@/content/modules/03-pricing.mdx"),
  4: () => import("@/content/modules/04-greeks.mdx"),
  5: () => import("@/content/modules/05-simple.mdx"),
  6: () => import("@/content/modules/06-spreads.mdx"),
  7: () => import("@/content/modules/07-volatility.mdx"),
  8: () => import("@/content/modules/08-matrix.mdx"),
  9: () => import("@/content/modules/09-crypto.mdx"),
  10: () => import("@/content/modules/10-exchanges.mdx"),
};

export async function generateStaticParams() {
  return MODULES.map((m) => ({ id: String(m.id) }));
}

export default async function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = Number(id);
  const meta = MODULES.find((m) => m.id === n);
  const loader = loaders[n];
  if (!meta || !loader) return notFound();

  const Mod = (await loader()).default;

  return (
    <article className="prose prose-sm max-w-none pb-24">
      <header className="mb-4">
        <p className="text-xs text-(--color-muted) mono">모듈 {String(n).padStart(2, "0")}</p>
        <h1 className="text-2xl font-bold m-0">
          {meta.emoji} {meta.titleKo}
        </h1>
      </header>
      <Mod />
      <ModuleNav current={n} />
    </article>
  );
}
```

- [ ] **Step 3: Add minimal `prose` styling in `app/globals.css`**

Append to `app/globals.css`:

```css
.prose h2 { font-size: 1.25rem; font-weight: 700; margin-top: 2rem; margin-bottom: 0.75rem; }
.prose h3 { font-size: 1.05rem; font-weight: 600; margin-top: 1.5rem; margin-bottom: 0.5rem; }
.prose p { line-height: 1.7; margin: 0.75rem 0; }
.prose ul, .prose ol { padding-left: 1.25rem; line-height: 1.7; margin: 0.5rem 0; }
.prose li { margin: 0.25rem 0; }
.prose strong { font-weight: 600; }
.prose blockquote { border-left: 3px solid var(--color-accent); padding-left: 1rem; color: var(--color-muted); }
.prose code { background: var(--color-card); padding: 0.1em 0.3em; border-radius: 4px; font-size: 0.9em; }
.prose table { width: 100%; border-collapse: collapse; margin: 1rem 0; font-size: 0.9rem; }
.prose th, .prose td { border: 1px solid var(--color-border); padding: 0.5rem; text-align: left; }
.prose th { background: var(--color-card); font-weight: 600; }
```

- [ ] **Step 4: Create placeholder MDX files so the route compiles**

```bash
mkdir -p content/modules
for i in 01-basics 02-payoff 03-pricing 04-greeks 05-simple 06-spreads 07-volatility 08-matrix 09-crypto 10-exchanges; do
  echo "## 작업 중\n\n곧 컨텐츠가 추가됩니다." > "content/modules/$i.mdx"
done
```

- [ ] **Step 5: Build verify**

```bash
npm run build
```

Expected: PASS, all 10 module pages prerendered.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat(learn): module route + MDX placeholders"
```

---

### Task 16: Module 1 — 옵션 기초

**Files:**
- Modify: `content/modules/01-basics.mdx`

- [ ] **Step 1: Replace `content/modules/01-basics.mdx`**

```mdx
import { Quiz } from "@/components/Quiz";

## 옵션이 뭔가요?

**옵션은 "선택권"** 입니다. 정확히는 **"미래 특정 시점에, 정해진 가격으로 자산을 사거나 팔 수 있는 권리"** 를 사고파는 계약이에요.

핵심은 **권리지 의무가 아니다** 라는 점. 살 권리는 갖고 있되, 안 행사해도 손해는 지불한 프리미엄(보험료)뿐입니다.

## 콜과 풋

| | 콜 (Call) | 풋 (Put) |
|---|---|---|
| 권리 | **살** 권리 | **팔** 권리 |
| 누가 사나 | 가격이 오를 거라 보는 사람 | 가격이 내릴 거라 보는 사람 |
| 비유 | 부동산 청약권 | 환매권/풋옵션 |

> 💡 **암기법**: Call 은 "Call up" (위로 부른다 = 상승 베팅), Put 은 "Put down" (아래로 놓는다 = 하락 베팅).

## 4가지 핵심 용어

1. **행사가 (Strike, K)** — 미래에 사고팔 가격. 미리 약속된 가격.
2. **만기 (Expiry, T)** — 권리를 행사할 수 있는 마감일.
3. **프리미엄 (Premium)** — 옵션의 가격. 권리를 사기 위해 지불하는 돈.
4. **현재가 (Spot, S)** — 기초자산의 지금 가격 (예: 현재 BTC 가격).

## ITM / ATM / OTM

옵션이 **지금 행사하면 이득인가** 를 보는 분류입니다.

| 콜 옵션 | 풋 옵션 | 의미 |
|---|---|---|
| S > K → **ITM** (In the Money) | S < K → ITM | 행사하면 이득 |
| S = K → **ATM** (At the Money) | S = K → ATM | 본전 |
| S < K → **OTM** (Out of the Money) | S > K → OTM | 행사하면 손해 |

> 예) BTC가 $70,000일 때, 행사가 $65,000 콜은 **ITM** (지금 행사하면 $5,000 이득). 같은 행사가의 풋은 **OTM**.

## 옵션 = 보험

옵션은 **보험과 거의 동일한 구조** 입니다.

- 프리미엄 = 보험료 (옵션 매수자가 매도자에게 지불)
- 행사가 = 보험금이 나오는 기준
- 만기 = 보험 만료일
- 매수자 = 가입자 (권리만 있고 의무 없음)
- 매도자 = 보험사 (의무 있음, 프리미엄을 받는 대가로 위험 인수)

## 크립토 옵션의 특징 (간단히)

- **24/7 거래**: 전통 옵션과 달리 잠을 자지 않습니다.
- **변동성 매우 큼**: BTC 옵션의 IV는 보통 50~120%, 주식의 2~3배.
- **만기 다양**: 일별, 주별, 월별, 분기별. 입문자는 **월별** 만기로 시작 권장.
- **표기**: `BTC-30MAY26-70000-C` = BTC 30May2026 만기 70000 행사가 콜

<Quiz
  moduleId={1}
  questions={[
    {
      q: "BTC가 $70,000인 상황에서 행사가 $80,000인 풋 옵션은?",
      options: ["ITM (이득 나는 상태)", "ATM (본전)", "OTM (손해 나는 상태)"],
      answerIndex: 0,
      explain: "풋은 '팔 권리'. 행사하면 시장가 $70,000짜리를 $80,000에 팔 수 있으므로 $10,000 이득 → ITM.",
    },
    {
      q: "옵션 매수자가 만기에 권리를 행사하지 않으면?",
      options: [
        "행사가만큼 손실이 발생한다",
        "지불한 프리미엄만 손실이고 추가 손해는 없다",
        "추가 증거금이 차감된다",
      ],
      answerIndex: 1,
      explain: "옵션은 권리이지 의무가 아니므로, 행사하지 않으면 프리미엄만 사라집니다. 보험료를 그냥 날리는 것과 같음.",
    },
    {
      q: "강세 전망인 트레이더가 가장 자연스럽게 선택할 옵션은?",
      options: ["콜 매수", "풋 매수", "콜 매도"],
      answerIndex: 0,
      explain: "콜은 '살 권리'. 가격이 오르면 가치가 커집니다.",
    },
    {
      q: "ATM 옵션의 정의는?",
      options: ["만기가 가장 짧은 옵션", "행사가 = 현재가", "프리미엄이 가장 비싼 옵션"],
      answerIndex: 1,
      explain: "ATM은 At the Money — 현재가와 행사가가 같은 옵션.",
    },
  ]}
/>
```

- [ ] **Step 2: Build verify**

```bash
npm run build
```

Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add content/modules/01-basics.mdx
git commit -m "docs(module-1): 옵션 기초"
```

---

### Task 17: Module 2 — 페이로프

**Files:**
- Modify: `content/modules/02-payoff.mdx`

- [ ] **Step 1: Replace `content/modules/02-payoff.mdx`**

```mdx
import { Quiz } from "@/components/Quiz";
import { StrategyCard } from "@/components/StrategyCard";
import { STRATEGIES } from "@/lib/strategies";

## 페이로프(Payoff)란?

**만기 시점에 옵션의 가치가 얼마인가** 를 가격에 따라 그려놓은 그래프입니다. "이 가격이면 얼마 벌고/잃는다" 가 한눈에 보여서, 옵션 학습의 가장 핵심 도구예요.

## 페이로프 공식 (간단)

만기 시 기초자산 가격을 `S_T` 라고 할 때:

- **콜 매수**: max(S_T - K, 0) − 프리미엄
- **콜 매도**: 프리미엄 − max(S_T - K, 0)
- **풋 매수**: max(K - S_T, 0) − 프리미엄
- **풋 매도**: 프리미엄 − max(K - S_T, 0)

→ **매수자는 권리를 행사할 때만 이득**, **매도자는 행사 안 될 때 프리미엄을 그대로 가져감**.

## 손익분기점 (Break-Even)

이익도 손실도 없는 가격. 콜 매수의 BEP = K + 프리미엄. 풋 매수의 BEP = K − 프리미엄.

> BTC 행사가 $70k 콜을 프리미엄 $1,500에 샀다면, 만기에 $71,500 이상이어야 본전. 그 위로 1달러 오를 때마다 $1 이익.

## 직접 페이로프 보기

아래 카드를 눌러서 만기 시 손익이 어떻게 그려지는지 확인하세요. 슬라이더로 스프레드 폭을 조정하면 모양이 바뀝니다.

<StrategyCard meta={STRATEGIES.find((s) => s.id === "long_call")!} spot={100} defaultOpen />

<StrategyCard meta={STRATEGIES.find((s) => s.id === "long_put")!} spot={100} />

<StrategyCard meta={STRATEGIES.find((s) => s.id === "short_call")!} spot={100} />

<StrategyCard meta={STRATEGIES.find((s) => s.id === "short_put")!} spot={100} />

## 4가지 단순 포지션의 한 줄 요약

| 포지션 | 최대 이익 | 최대 손실 | 시장 전망 |
|---|---|---|---|
| 콜 매수 | 무한대 | 프리미엄 | 강하게 상승 |
| 콜 매도 | 프리미엄 | **무한대** | 약세 또는 횡보 |
| 풋 매수 | K − 프리미엄 | 프리미엄 | 강하게 하락 |
| 풋 매도 | 프리미엄 | K까지 큰 손실 | 강세 또는 횡보 |

> ⚠️ **콜 매도와 풋 매도는 손실이 매우 큽니다.** 입문 단계에서는 매수 위주로 시작하세요.

<Quiz
  moduleId={2}
  questions={[
    {
      q: "BTC 행사가 $70k 콜을 프리미엄 $2,000에 매수했다. 만기 BEP는?",
      options: ["$68,000", "$70,000", "$72,000"],
      answerIndex: 2,
      explain: "BEP = K + 프리미엄 = 70,000 + 2,000 = 72,000",
    },
    {
      q: "콜 매도(short call)의 가장 큰 위험은?",
      options: ["만기가 길수록 프리미엄이 비싸진다", "기초자산 가격이 무한히 오르면 손실도 무한", "행사가가 ATM일 때만 손실"],
      answerIndex: 1,
      explain: "콜 매도는 상방이 막혀 있지 않아 이론상 무한 손실. 입문 단계에서 비추.",
    },
    {
      q: "풋 매수의 최대 손실은?",
      options: ["프리미엄", "행사가", "무제한"],
      answerIndex: 0,
      explain: "매수자는 권리만 있어서 잃을 수 있는 건 지불한 프리미엄뿐.",
    },
  ]}
/>
```

- [ ] **Step 2: Build verify**

```bash
npm run build
```

Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add content/modules/02-payoff.mdx
git commit -m "docs(module-2): 페이로프"
```

---

### Task 18: Module 3 — 옵션 가격 결정

**Files:**
- Modify: `content/modules/03-pricing.mdx`

- [ ] **Step 1: Replace `content/modules/03-pricing.mdx`**

```mdx
import { Quiz } from "@/components/Quiz";
import { GreeksDashboard } from "@/components/GreeksDashboard";

## 옵션 프리미엄은 어떻게 정해질까?

**프리미엄 = 내재가치 + 시간가치**

### 내재가치 (Intrinsic Value)

만기에 **지금 행사하면 받을 돈**.
- 콜: max(S − K, 0)
- 풋: max(K − S, 0)

ATM/OTM 옵션은 내재가치가 0. 시간가치만 남음.

### 시간가치 (Time Value)

> "혹시 만기 전에 좋은 일이 일어날지도 모르잖아?" 의 가격.

만기까지 남은 시간이 길수록, 변동성이 클수록, 시간가치가 큽니다.

## IV (내재변동성, Implied Volatility) — 가장 중요한 개념

IV는 **시장이 보고 있는 미래 변동성** 입니다. 옵션 가격이 비싸지면 → IV가 높다고 해석.

| | BTC IV | 미국 주식 IV |
|---|---|---|
| 평소 | 50~70% | 15~25% |
| 큰 이벤트 직전 | 80~120% | 30~50% |
| 극단적 시기 | 150%+ | 80%+ |

> 💡 **IV를 크기로 비교하지 마세요.** BTC IV 60%가 주식보다 높다고 "비싸다"고 단정 못 함. **비교는 같은 자산의 평균 IV (이른바 IV Rank)** 와 해야 합니다.

## Black-Scholes 한눈에 (직관만)

5개 입력으로 옵션 가격이 정해집니다.

1. 현재가 (S) — 기초자산 가격
2. 행사가 (K) — 약속된 가격
3. 만기 (T) — 시간
4. 무위험이자율 (r) — 보통 BTC 옵션은 미국 단기 금리
5. **IV (σ)** — 가장 영향이 큼

## 만져보기

행사가는 그대로 두고 IV(σ)와 만기(일)만 슬라이더로 움직여보세요. **시간이 줄거나 IV가 떨어지면 가격이 어떻게 변하나요?**

<GreeksDashboard moduleId={3} initial={{ type: "call", S: 70000, K: 70000, T: 0.25, r: 0.04, sigma: 0.7 }} />

> ⚠️ 슬라이더 범위가 50~150이라 BTC가격 표기는 단순화되어 있지만, 패턴은 동일합니다.

<Quiz
  moduleId={3}
  questions={[
    {
      q: "프리미엄에서 시간가치만 남는 옵션은?",
      options: ["ITM 옵션", "ATM/OTM 옵션", "만기 직전 OTM 옵션"],
      answerIndex: 1,
      explain: "ATM/OTM은 내재가치가 0이라 프리미엄 전체가 시간가치.",
    },
    {
      q: "다른 조건이 같을 때, IV가 오르면 옵션 가격은?",
      options: ["떨어진다", "오른다", "변하지 않는다"],
      answerIndex: 1,
      explain: "변동성이 크다 = 만기 전에 큰 가격 변동 가능성이 크다 → 옵션 매력 ↑ → 가격 ↑",
    },
    {
      q: "만기에 가까워질수록 ATM 옵션의 시간가치는?",
      options: ["빠르게 줄어든다", "늘어난다", "변하지 않는다"],
      answerIndex: 0,
      explain: "시간이 줄면 '좋은 일이 일어날 시간'도 줄어드니까 시간가치 감소(이게 세타 손실).",
    },
  ]}
/>
```

- [ ] **Step 2: Build verify + commit**

```bash
npm run build
git add content/modules/03-pricing.mdx
git commit -m "docs(module-3): 옵션 가격 결정"
```

---

### Task 19: Module 4 — 그릭스

**Files:**
- Modify: `content/modules/04-greeks.mdx`

- [ ] **Step 1: Replace `content/modules/04-greeks.mdx`**

```mdx
import { Quiz } from "@/components/Quiz";
import { GreeksDashboard } from "@/components/GreeksDashboard";

## 그릭스 = 옵션 포지션의 계기판

옵션 가격은 5개 변수에 의해 변합니다. 그릭스는 **각 변수가 1단위 움직였을 때 옵션 가격이 얼마나 변하나** 를 알려줍니다.

| 그릭 | 무엇을 측정 | 직관 |
|---|---|---|
| **델타 (Δ)** | 기초자산 가격 1↑ → 옵션 가격 변화 | "방향성 노출도" |
| **감마 (Γ)** | 가격이 변할 때 델타가 얼마나 변하나 | "델타의 가속도" |
| **세타 (Θ)** | 하루가 지나면 옵션 가격 변화 (보통 음수) | "시간이 갉아먹는 속도" |
| **베가 (V)** | IV 1% 변하면 옵션 가격 변화 | "변동성 노출도" |
| **로 (ρ)** | 금리 1% 변하면 옵션 가격 변화 | "금리 민감도" — 보통 무시 |

## 델타: "옵션이 현물처럼 행동하는 정도"

| 델타 값 | 의미 |
|---|---|
| 콜 0.5 (= 50델타) | ATM 콜. 현물 1단위 ≈ 콜 2개의 방향성 노출 |
| 콜 0.9 (= 90델타) | 깊은 ITM 콜. 거의 현물처럼 움직임 |
| 콜 0.1 (= 10델타) | 깊은 OTM 콜. 가격에 거의 반응 안 함 |
| 풋 -0.5 | ATM 풋. 음수임에 주목 |

> 💡 **델타는 "확률"로도 해석 가능**: 50델타 콜 ≈ 만기에 ITM 될 확률 ≈ 50%. 정확한 정의는 아니지만 직관용으로 유용.

## 세타: "옵션 매수자는 매일 돈을 잃는다"

세타는 보통 **음수**. 하루 지날 때마다 옵션 가치가 줄어듭니다.

- 만기 직전일수록 세타 손실 가속 (가까운 만기일수록 감속도 ↑)
- ATM 옵션의 세타가 가장 큼
- **옵션 매도자에게는 세타가 친구** (매일 시간가치를 먹음)

## 베가: "IV가 깨지면 가격도 깨진다"

이벤트(예: BTC 반감기, FOMC) 직전에 IV가 부풀어 있다가, 이벤트 후 **IV crush** (급락)이 자주 발생. 매수 포지션이라면 IV 하락만으로도 손실.

## 4개 그릭 동시에 보기

아래 슬라이더를 움직이면서 각 그릭이 어떻게 변하는지 관찰하세요.

- **만기일을 줄이면** 세타가 어떻게 변하나요?
- **IV를 올리면** 베가가 어떻게 변하나요?
- **현재가를 행사가에서 멀리 옮기면** 감마가 어떻게 변하나요?

<GreeksDashboard moduleId={4} />

## 트레이더의 첫 그릭스 체크리스트

새 포지션을 열기 전에 자문해보세요:

1. **방향이 맞나?** → 델타
2. **시간이 내 편인가, 적인가?** → 세타 부호
3. **IV가 높을 때 매수, 낮을 때 매도하고 있는가?** → 베가
4. **포지션이 갑자기 폭주할 위험이 있나?** → 감마

<Quiz
  moduleId={4}
  questions={[
    {
      q: "ATM 콜 옵션을 매수했다. 다음 중 부호가 맞는 것은?",
      options: ["델타 양수, 세타 양수", "델타 양수, 세타 음수", "델타 음수, 세타 음수"],
      answerIndex: 1,
      explain: "콜 매수는 델타 양수 (가격↑이면 이득), 매수자는 세타 음수 (시간이 적).",
    },
    {
      q: "BTC 반감기 직전에 IV가 매우 높다. 콜을 매수하면 어떤 위험?",
      options: ["감마 폭주 위험", "이벤트 후 IV crush로 베가 손실", "델타가 갑자기 음수가 됨"],
      answerIndex: 1,
      explain: "이벤트 후 IV가 빠르게 떨어지는 'IV crush'가 흔함. 베가 노출이 큰 포지션은 위험.",
    },
    {
      q: "옵션 매도자에게 가장 친화적인 그릭은?",
      options: ["감마", "세타", "베가"],
      answerIndex: 1,
      explain: "세타가 음수면 매수자는 손해, 매도자는 이득. 매도자는 시간을 먹는다.",
    },
    {
      q: "감마가 가장 큰 옵션은?",
      options: ["깊은 ITM", "ATM 만기 임박", "깊은 OTM"],
      answerIndex: 1,
      explain: "ATM이고 만기 임박일수록 감마 최대. '단기 ATM은 폭주 위험'으로 기억.",
    },
  ]}
/>
```

- [ ] **Step 2: Build + commit**

```bash
npm run build
git add content/modules/04-greeks.mdx
git commit -m "docs(module-4): 그릭스"
```

---

### Task 20: Module 5 — 단순 전략

**Files:**
- Modify: `content/modules/05-simple.mdx`

- [ ] **Step 1: Replace `content/modules/05-simple.mdx`**

```mdx
import { Quiz } from "@/components/Quiz";
import { StrategyCard } from "@/components/StrategyCard";
import { STRATEGIES } from "@/lib/strategies";

## 한 다리(leg)로 끝내는 4가지 + 현물 결합 2가지

### 1. 콜 매수 (Long Call)

- **전망**: 강하게 상승
- **최대 이익**: 무한대
- **최대 손실**: 프리미엄
- **언제**: 강한 상승을 예상하지만 현물 매수 자본은 부담스러울 때, 또는 레버리지가 필요할 때

<StrategyCard meta={STRATEGIES.find((s) => s.id === "long_call")!} spot={100} />

### 2. 풋 매수 (Long Put)

- **전망**: 강하게 하락
- **최대 이익**: K − 프리미엄
- **최대 손실**: 프리미엄
- **언제**: 보유 자산 헤지, 또는 약세 베팅

<StrategyCard meta={STRATEGIES.find((s) => s.id === "long_put")!} spot={100} />

### 3. 콜 매도 (Short Call) ⚠️

- **전망**: 약세 또는 횡보 + IV 하락 기대
- **최대 이익**: 프리미엄
- **최대 손실**: 무제한
- **입문 단계에서는 비추** — 단독으로 쓰지 말고 다음의 커버드콜이나 스프레드로 묶어 쓰세요.

### 4. 풋 매도 (Short Put)

- **전망**: 횡보 또는 강세 + IV 하락 기대
- **최대 이익**: 프리미엄
- **최대 손실**: K까지 (행사가만큼 떨어지면 큰 손실)
- **언제**: "이 가격이면 사도 좋다" 는 가격에서 풋 매도 → 프리미엄 받고 더 싸게 사거나 안 사거나

<StrategyCard meta={STRATEGIES.find((s) => s.id === "short_put")!} spot={100} />

### 5. 커버드콜 (Covered Call) — 보유자 추천

**현물 매수 + 콜 매도** 의 조합. BTC를 들고 있는데 "당분간 큰 상승은 없을 것 같다" 싶을 때 콜을 팔아 프리미엄을 챙깁니다. 만약 가격이 행사가 위로 올라가면 그 가격에 BTC를 팔게 되는 의무.

- **언제**: BTC를 장기 보유 중인데 단기 박스권 또는 약상승 예상
- **장점**: 매달 안정적 인컴
- **단점**: 큰 상승장에서 상승분이 제한됨

<StrategyCard meta={STRATEGIES.find((s) => s.id === "covered_call")!} spot={100} />

### 6. 프로텍티브풋 (Protective Put) — 보험

**현물 매수 + 풋 매수.** BTC를 보유 중인데 단기 하락 위험이 신경 쓰일 때, 풋을 사서 보험을 듭니다. 보험료(프리미엄)만큼 수익률은 깎이지만, 폭락 시 안전망.

- **언제**: 큰 이벤트(FOMC, 규제) 전 단기 헤지
- **결과**: 손실 최대치를 K − S까지 캡

<StrategyCard meta={STRATEGIES.find((s) => s.id === "protective_put")!} spot={100} />

## 빠른 의사결정 표

| 보유 자산 | 시장 전망 | 추천 |
|---|---|---|
| 없음 | 강한 상승 | 콜 매수 |
| 없음 | 강한 하락 | 풋 매수 |
| 없음 | 횡보 + 매수 의향 가격 있음 | 풋 매도 |
| 보유 중 | 박스권 / 약상승 | 커버드콜 |
| 보유 중 | 단기 하방 위험 | 프로텍티브풋 |

<Quiz
  moduleId={5}
  questions={[
    {
      q: "BTC를 1개 보유 중이고 'FOMC가 무서워' 라고 생각한다면?",
      options: ["커버드콜", "프로텍티브풋", "풋 매도"],
      answerIndex: 1,
      explain: "단기 하방 위험을 보험으로 막고 싶다면 풋 매수(=프로텍티브풋).",
    },
    {
      q: "단순 전략 중 매도 측의 손실이 무한대인 것은?",
      options: ["콜 매수", "콜 매도", "풋 매수"],
      answerIndex: 1,
      explain: "콜 매도는 가격이 무한히 오르면 손실도 무한.",
    },
    {
      q: "커버드콜의 단점은?",
      options: ["손실이 무제한", "큰 상승장에서 이익 제한", "프리미엄을 지불해야 함"],
      answerIndex: 1,
      explain: "행사가 위로 올라가면 BTC를 행사가에 팔아야 해서 그 위 상승은 못 먹음.",
    },
  ]}
/>
```

- [ ] **Step 2: Build + commit**

```bash
npm run build
git add content/modules/05-simple.mdx
git commit -m "docs(module-5): 단순 전략"
```

---

### Task 21: Module 6 — 스프레드

**Files:**
- Modify: `content/modules/06-spreads.mdx`

- [ ] **Step 1: Replace `content/modules/06-spreads.mdx`**

```mdx
import { Quiz } from "@/components/Quiz";
import { StrategyCard } from "@/components/StrategyCard";
import { STRATEGIES } from "@/lib/strategies";

## 스프레드란?

**같은 종류의 옵션을 동시에 매수+매도** 해서 손익 모양을 다듬는 전략. 양쪽이 만기/행사가 차이로 갈리며, 가장 흔한 건 행사가가 다른 **수직 스프레드(Vertical)** 입니다.

장점:
- 단순 매수보다 **프리미엄 비용이 싸다** (한쪽 매도로 상쇄)
- 손실이 **명확히 캡핑** 됨

단점:
- 이익도 캡핑됨 (한쪽이 깎아먹음)

## 1. 불 콜 스프레드 (Bull Call Spread) — 강세 + IV 상승 기대

**낮은 행사가 콜 매수 + 높은 행사가 콜 매도.** 강세 전망인데 무한대 상승까지는 기대하지 않고, 매수 비용만 줄이고 싶을 때.

- **언제**: 적당한 상승 (예: BTC $70k → $75k 정도) 예상
- **최대 이익**: K2 − K1 − 순 프리미엄
- **최대 손실**: 순 프리미엄(데빗)

<StrategyCard meta={STRATEGIES.find((s) => s.id === "bull_call_spread")!} spot={100} defaultOpen />

## 2. 베어 풋 스프레드 (Bear Put Spread) — 약세 + IV 상승 기대

**높은 행사가 풋 매수 + 낮은 행사가 풋 매도.** 적당한 하락에 베팅.

<StrategyCard meta={STRATEGIES.find((s) => s.id === "bear_put_spread")!} spot={100} />

## 3. 불 풋 스프레드 (Bull Put Spread) — 강세 + IV 하락 기대 (크레딧)

**낮은 행사가 풋 매수 + 높은 행사가 풋 매도.** 즉시 프리미엄을 받고(크레딧), 가격이 떨어지지 않으면 그 프리미엄을 그대로 챙김.

- **언제**: "안 떨어질 것 같다" 는 강한 확신
- **장점**: 시간이 친구 (세타 +)
- **단점**: 떨어지면 손실. 단, 손실은 제한됨.

<StrategyCard meta={STRATEGIES.find((s) => s.id === "bull_put_spread")!} spot={100} />

## 4. 베어 콜 스프레드 (Bear Call Spread) — 약세 + IV 하락 기대 (크레딧)

거울 버전. "안 오를 것 같다" 는 확신 + 시간 친구.

<StrategyCard meta={STRATEGIES.find((s) => s.id === "bear_call_spread")!} spot={100} />

## 데빗 vs 크레딧 — 한 줄 정리

| | 매수 위주 (데빗) | 매도 위주 (크레딧) |
|---|---|---|
| 진입 시 현금 | 지불 | 수령 |
| 시간 (세타) | 적 | 친구 |
| 변동성 (베가) | 친구 | 적 |
| 큰 변동 | 좋음 | 나쁨 |

> 💡 **방향성 + 변동성** 두 축으로 스프레드를 골라야 합니다. 강세를 본다고 무조건 불 콜 스프레드가 답은 아니에요.

<Quiz
  moduleId={6}
  questions={[
    {
      q: "BTC가 $70k. '안 떨어질 것 같고 IV도 높다' 면 가장 자연스러운 선택?",
      options: ["불 콜 스프레드 (데빗)", "불 풋 스프레드 (크레딧)", "베어 풋 스프레드"],
      answerIndex: 1,
      explain: "약하지 않은 강세 + IV 하락 기대 → 크레딧 풋 스프레드. 시간이 내 편.",
    },
    {
      q: "데빗 스프레드의 특징은?",
      options: ["진입 시 프리미엄을 받는다", "세타가 친구", "최대 손실 = 진입 시 지불한 순 프리미엄"],
      answerIndex: 2,
      explain: "데빗은 매수 위주라 비용 지불, 손실은 그 비용에 캡핑.",
    },
    {
      q: "스프레드의 핵심 장점은?",
      options: ["이익이 무한대", "비용 절감 + 손실 캡", "변동성에서 자유로움"],
      answerIndex: 1,
      explain: "양쪽 다리로 비용을 줄이고 손실을 명확히 캡핑하는 게 스프레드의 본질.",
    },
  ]}
/>
```

- [ ] **Step 2: Build + commit**

```bash
npm run build
git add content/modules/06-spreads.mdx
git commit -m "docs(module-6): 스프레드"
```

---

### Task 22: Module 7 — 변동성 전략

**Files:**
- Modify: `content/modules/07-volatility.mdx`

- [ ] **Step 1: Replace `content/modules/07-volatility.mdx`**

```mdx
import { Quiz } from "@/components/Quiz";
import { StrategyCard } from "@/components/StrategyCard";
import { STRATEGIES } from "@/lib/strategies";

## 변동성 전략 = 방향성보다 "얼마나 움직일까"에 베팅

방향은 모르겠지만 "크게 움직일 것 같다" 또는 "안 움직일 것 같다" 일 때 쓰는 전략들.

## 1. 롱 스트래들 (Long Straddle)

**같은 행사가의 콜 + 풋 동시 매수.** 강한 폭발(큰 상승 OR 큰 하락) 예상.

- **언제**: 큰 이벤트(반감기, FOMC, 큰 발표) 전, 방향은 모를 때
- **최대 이익**: 무한대
- **최대 손실**: 두 프리미엄 합 (이벤트가 별일 없이 지나가면 IV crush로 빠르게 손실)

<StrategyCard meta={STRATEGIES.find((s) => s.id === "long_straddle")!} spot={100} defaultOpen />

## 2. 롱 스트랭글 (Long Strangle)

스트래들과 비슷하지만 **다른 행사가의 OTM 콜과 OTM 풋 매수**. 더 싸지만 더 큰 움직임이 필요.

<StrategyCard meta={STRATEGIES.find((s) => s.id === "long_strangle")!} spot={100} />

## 3. 숏 스트래들 (Short Straddle) — 위험!

**같은 행사가의 콜 + 풋 동시 매도.** "거의 안 움직일 것 같다" 베팅 + 시간 + IV 하락이 모두 친구.

- **위험**: 양방향 다 손실 무한대. **마진 콜 위험**.
- 입문자에게는 강력 비추.

## 4. 아이언 콘도르 (Iron Condor) — 안전한 횡보 베팅

숏 스트래들의 손실을 캡핑한 버전. **OTM 풋 매수 + ITM 풋 매도 + ITM 콜 매도 + OTM 콜 매수.**

- **언제**: BTC가 박스권에서 놀 것 같고 IV가 충분히 높을 때
- **최대 이익**: 진입 시 받은 크레딧
- **최대 손실**: 캡핑됨

<StrategyCard meta={STRATEGIES.find((s) => s.id === "iron_condor")!} spot={100} />

## 5. 롱 버터플라이 (Long Butterfly)

핀 포인트 횡보 베팅. **콜 K1 매수 + 콜 K2 (=ATM) 2개 매도 + 콜 K3 매수.** K2 근처에서 정확히 끝나면 큰 이익.

<StrategyCard meta={STRATEGIES.find((s) => s.id === "long_butterfly")!} spot={100} />

## 정리표

| 전략 | 시장 전망 | IV 전망 | 최대 손실 |
|---|---|---|---|
| 롱 스트래들/스트랭글 | 큰 변동 | 상승 | 두 프리미엄 합 |
| 숏 스트래들 | 횡보 | 하락 | 무제한 ⚠️ |
| 아이언 콘도르 | 박스 | 하락 또는 유지 | 캡핑 |
| 롱 버터플라이 | 핀포인트 횡보 | 어느 쪽이든 | 진입 비용 |

<Quiz
  moduleId={7}
  questions={[
    {
      q: "BTC 반감기 1주일 전, '뭔가 크게 움직일 것 같지만 방향은 모르겠다'. 자연스러운 선택?",
      options: ["롱 스트래들", "숏 스트래들", "커버드콜"],
      answerIndex: 0,
      explain: "방향 무관 + 큰 변동 베팅 = 롱 스트래들. 단, 이벤트 후 IV crush 주의.",
    },
    {
      q: "아이언 콘도르의 특징은?",
      options: ["박스권 베팅 + 손실 무제한", "박스권 베팅 + 손실 캡핑", "큰 변동 베팅"],
      answerIndex: 1,
      explain: "숏 스트래들의 손실 무제한 문제를 양쪽 OTM 옵션 매수로 캡핑한 게 콘도르.",
    },
    {
      q: "롱 스트래들의 적은?",
      options: ["IV 상승", "큰 가격 변동", "이벤트 후 IV crush"],
      answerIndex: 2,
      explain: "이벤트 후 IV가 급락하면 가격이 안 움직여도 베가로 손실.",
    },
  ]}
/>
```

- [ ] **Step 2: Build + commit**

```bash
npm run build
git add content/modules/07-volatility.mdx
git commit -m "docs(module-7): 변동성 전략"
```

---

### Task 23: Module 8 — 시장상황 → 전략 매트릭스 (핵심)

**Files:**
- Modify: `content/modules/08-matrix.mdx`

- [ ] **Step 1: Replace `content/modules/08-matrix.mdx`**

```mdx
import { Quiz } from "@/components/Quiz";
import { StrategyMatrix } from "@/components/StrategyMatrix";

## 이 코스의 핵심 챕터입니다

지금까지 배운 모든 전략을 **하나의 의사결정 도구** 로 모으겠습니다. 트레이딩의 시작은 항상 **시장 시각** 입니다. 시각 → 전략. 전략 → 진입.

## 두 축: 방향성 × 변동성

| | 변동성 ↑ (이벤트 임박) | 변동성 → (안정) | 변동성 ↓ (IV 고점) |
|---|---|---|---|
| **강세** | 롱콜, 불콜스프레드 | 불콜스프레드, 풋 매도 | 커버드콜, 숏콜+풋매도 (위험) |
| **횡보** | 롱 스트래들/스트랭글 | (모호) 아이언 콘도르 (소폭) | 숏 스트래들, 아이언 콘도르 |
| **약세** | 롱풋, 베어풋스프레드 | 베어풋스프레드, 커버드콜 | 숏콜, 베어콜스프레드 |

## 시장 진단하는 법 (간단 체크리스트)

### 방향성
1. 주봉 추세선 — 우상향/우하향/박스?
2. 주요 지지/저항 위치는?
3. 매크로 이벤트 (FOMC, 규제, 반감기) 임박?

### 변동성
1. **IV Rank/Percentile** — 최근 1년 IV 분포에서 지금이 어디?
   - IV Rank 70% 이상 → 변동성 높음 → **매도 유리**
   - IV Rank 30% 이하 → 변동성 낮음 → **매수 유리**
2. **현실 변동성(RV) vs IV** — IV >> RV이면 옵션이 비싸다 → 매도 유리
3. 이벤트 직전이면 IV가 인위적으로 부풀려있음 → 이벤트 후 crush 주의

> 💡 **첫 번째 트레이드 규칙**: IV가 평균보다 비싸면 매도 위주, 싸면 매수 위주.

## 의사결정 도구로 직접 선택해보기

**아래에서 당신의 시각을 선택하세요. 추천 전략과 페이로프가 자동으로 나옵니다.**

<StrategyMatrix spot={100} />

## 자주 빠지는 함정

1. **방향만 보고 IV 무시** — 강세 본다고 무조건 콜 매수가 답 아님. IV가 비싸면 스프레드/풋매도가 더 나을 수도.
2. **Worst-case 안 본다** — 매도 다리가 있는 전략은 항상 최대 손실 시뮬을 미리 그려보세요.
3. **만기 너무 짧음** — 첫 트레이드는 30~45일 만기로 (감마/세타 폭주 피하기).
4. **사이즈 과대** — 자본의 1~3% 룰. 옵션은 IV 한 번 흔들리면 -50% 갑니다.

<Quiz
  moduleId={8}
  questions={[
    {
      q: "강세 전망 + IV가 매우 높은 상황에서 가장 적합한 것은?",
      options: ["롱콜", "불 풋 스프레드 (크레딧)", "롱 스트래들"],
      answerIndex: 1,
      explain: "강세 + IV 하락 기대 → 풋매도 또는 불풋스프레드가 효율적.",
    },
    {
      q: "이벤트 직전에 IV가 비정상적으로 높다. 매수 포지션이라면 무엇이 가장 위험?",
      options: ["델타가 음수가 되는 것", "이벤트 후 IV crush로 베가 손실", "감마가 0이 되는 것"],
      answerIndex: 1,
      explain: "이벤트가 별일 없이 끝나면 IV가 빠르게 떨어져 가격이 그대로여도 손실.",
    },
    {
      q: "IV Rank가 80%다. 어떤 의미?",
      options: ["변동성이 평소보다 낮다", "최근 1년 중 IV가 매우 높은 편", "옵션 매수가 유리하다"],
      answerIndex: 1,
      explain: "IV Rank 80%는 최근 1년 중 IV가 상위 20% 구간. 매도 유리 시점.",
    },
    {
      q: "횡보 전망 + IV 매우 높음. 가장 자연스러운 전략은?",
      options: ["롱 스트래들", "아이언 콘도르", "롱콜"],
      answerIndex: 1,
      explain: "박스권 + 매도 유리 → 아이언 콘도르 (위쪽/아래쪽 다 캡핑된 매도).",
    },
  ]}
/>
```

- [ ] **Step 2: Build + commit**

```bash
npm run build
git add content/modules/08-matrix.mdx
git commit -m "docs(module-8): 시장상황 → 전략 매트릭스 (핵심)"
```

---

### Task 24: Module 9 — 크립토 옵션 실전

**Files:**
- Modify: `content/modules/09-crypto.mdx`

- [ ] **Step 1: Replace `content/modules/09-crypto.mdx`**

```mdx
import { Quiz } from "@/components/Quiz";

## 크립토 옵션 시장의 특징

전통 옵션 시장과 다른 점들. 이걸 알아야 함정에 안 걸립니다.

### 1. 24/7 거래

- 주말/공휴일 무관, 잠 안 자는 시장
- 만기일도 한국 시간 자정에 끝나는 게 아닌, **UTC 8:00 (한국 17:00)** 가 표준

### 2. IV가 일반적으로 매우 높다

| 자산 | 평소 IV |
|---|---|
| BTC | 50~70% |
| ETH | 60~80% |
| SOL/기타 | 70~120% |
| 미국 주식 | 15~25% |

→ 옵션이 **상대적으로 비싸다**. 매도 전략이 통계적으로 유리한 환경. 단, 변동성 폭주 위험도 큼.

### 3. IV 스큐 패턴

크립토는 **풋 스큐**와 **콜 스큐**가 자산별로 다릅니다:
- **BTC**: 거의 대칭 또는 살짝 콜 스큐 (상승 베팅 수요 ↑)
- **ETH**: 약한 풋 스큐 (다운사이드 헤지 수요)
- **알트코인**: 강한 콜 스큐 (한 방 노리는 수요)

> 💡 스큐는 시장이 두려워하는 방향을 보여주는 지표. 풋이 비싸면 시장은 하락을 무서워하는 중.

### 4. 주요 이벤트

| 이벤트 | 영향 |
|---|---|
| BTC 반감기 (4년) | IV 큰 변화, 사전 IV 부풀림 |
| ETH 업그레이드 | ETH 옵션 IV 변동 |
| FOMC (월 1~2회) | 매크로 IV 변동 |
| 만기 (월말 금) | 큰 거래량, 핀 리스크 |
| 미국 주요 데이터 (CPI, NFP) | 단기 IV |

### 5. 만기 컨벤션

- **데일리/위클리**: 변동성 높지만 감마 폭주 위험
- **먼슬리**: 가장 유동성 높음, 입문 권장
- **쿼터리**: Q1/Q2/Q3/Q4 마지막 금. 가장 유동성 큰 데일트 만기

> 입문자는 **만기 30~45일** 의 ATM 또는 슬쩍 OTM에서 시작하세요.

## IV crush 사례

BTC 반감기 1주일 전:
- ATM 콜 IV = 90% (평소 60%) → 가격 부풀림
- 반감기 발생, 시장 큰 변동 없음
- 다음 날 IV = 65% → 가격 -30%

→ 매수자는 가격이 안 움직여도 큰 손실. **매도자에게는 절호의 기회**.

## BTC 옵션 시작 단계 워크플로

1. 시각 정하기 (주간 리뷰)
2. IV Rank 확인 (Deribit 또는 Greeks.live)
3. 시각 + IV 조합으로 전략 후보 추리기 (모듈 8 매트릭스)
4. 만기 30~45일, ATM 또는 1δ OTM 권장
5. 사이즈는 자본의 1~3%
6. 진입 후 손절 라인 미리 정하기 (예: 프리미엄의 50% 손실 시)

## 자주 빠지는 함정 (크립토 특화)

- **단기 만기에 매혹** → 감마 폭주, 슬리피지 큰 함정
- **반감기 직전 매수** → IV crush 함정
- **알트코인 옵션 진입** → 유동성 부족, 호가 스프레드 큼
- **마진 옵션의 함정** → 인버스 옵션은 가격 변동에 비선형으로 반응 (모듈 10 참고)

<Quiz
  moduleId={9}
  questions={[
    {
      q: "BTC 반감기 1주일 전 IV가 평소 대비 50% 높다. 매수 포지션 진입의 가장 큰 리스크?",
      options: ["감마 폭주", "이벤트 후 IV crush", "스큐가 뒤집힘"],
      answerIndex: 1,
      explain: "이벤트 임박 → IV 부풀림 → 이벤트 후 IV가 빠르게 정상으로 돌아옴 = crush.",
    },
    {
      q: "크립토 옵션 입문자에게 권장되는 만기는?",
      options: ["1~3일", "30~45일", "180일+"],
      answerIndex: 1,
      explain: "단기는 감마/세타가 너무 강해 폭주 위험. 30~45일이 균형점.",
    },
    {
      q: "IV Rank 90%는 무엇을 시사하나?",
      options: ["옵션 매수 적기", "옵션 매도 적기", "방향에 무관하게 진입 자제"],
      answerIndex: 1,
      explain: "IV가 최근 1년 중 매우 높음 → 옵션이 비쌈 → 매도가 통계적으로 유리.",
    },
  ]}
/>
```

- [ ] **Step 2: Build + commit**

```bash
npm run build
git add content/modules/09-crypto.mdx
git commit -m "docs(module-9): 크립토 옵션 실전"
```

---

### Task 25: Module 10 — 거래소별 차이 (부록)

**Files:**
- Modify: `content/modules/10-exchanges.mdx`

- [ ] **Step 1: Replace `content/modules/10-exchanges.mdx`**

```mdx
import { Quiz } from "@/components/Quiz";

## 거래소별 차이 — 부록

지금까지 배운 표준 페이로프는 **USDT/USDC 리니어 옵션** 기준입니다 (OKX, Binance, Bybit). Deribit은 **인버스 옵션**을 함께 운영해서 차이가 있어요.

## 1. 리니어 (USDT/USDC) — 우리가 배운 표준

- **마진**: USDT 또는 USDC
- **계약 가치**: USD 기준으로 직관적
- **페이로프**: 우리가 그동안 그린 그래프와 동일

> BTC 콜 K=$70k, 만기 BTC=$75k → 이익 = ($75,000 − $70,000) × 계약 수 (USD)

## 2. 인버스 (Deribit BTC, 일부 ETH 옵션)

- **마진**: BTC 자체로 (USDT 아님)
- **계약 가치**: 1계약 = $10 또는 $1 (Deribit BTC 옵션은 $1 per index point)
- **결제**: BTC로 받음 → BTC 가격 변동에 따라 USD 가치도 변함
- **페이로프**: 비선형 (∵ 마진과 결제가 BTC라서)

### 인버스 페이로프의 직관

100 BTC 행사가 콜을 1 BTC 프리미엄에 매수했다고 가정. 만기 BTC=$120k:
- 리니어라면 이익 = ($120k − $100k) = $20k
- 인버스 Deribit이라면? 페이로프 공식이 ((S−K)/S) × 계약수량으로 BTC 환산 → 받는 BTC가 $20k짜리지만, 받는 시점 BTC 가격으로 환산되며 고가일수록 BTC 자체의 USD가치 ↑

→ **만약 BTC가 떨어지면**: 인버스 옵션은 BTC로 받는 돈도 USD가치가 더 줄어듦 → 페이로프가 비대칭

> 💡 입문자에게는 **리니어 (USDT 마진)** 가 직관적. Deribit 사용 시 USDC 옵션도 골라잡을 수 있으니 그쪽을 권장.

## 거래소 비교

| | Deribit | OKX | Binance | Bybit |
|---|---|---|---|---|
| BTC 옵션 유동성 | 🥇 1위 | 2위 | 3위 | 작음 |
| 인버스 옵션 | ✅ | ❌ | ❌ | ❌ |
| USDC 리니어 | ✅ | ✅ | ✅ | ✅ |
| USDT 리니어 | ❌ | ✅ | ✅ | ✅ |
| 데일리 만기 | ✅ | 일부 | ✅ | ❌ |
| UI 입문 친화도 | △ (고급자용) | ○ | ○ | △ |

## 한국 사용자 가이드

- **Deribit**: KYC 없이 일정 한도까지 가능 (변경 가능). USDC 옵션이 표준에 가까움.
- **OKX**: 한국어 UI, USDT 옵션 종류 많음. 소액 시작에 좋음.
- **Binance**: 옵션 BTC/ETH만, 선물에 비하면 옵션 유동성 평범.

## 만기/행사가 컨벤션

- **만기 시간**: UTC 08:00 (한국 17:00) 표준 (대부분 거래소)
- **행사가 간격**: BTC 옵션 → $500~$2,000 간격, 큰 행사가일수록 간격 큼
- **티커 표기**: `BTC-30MAY26-70000-C` (자산-만기일-행사가-C/P)
- **결제 방식**: 대부분 현금 결제(cash-settled), 인버스는 BTC로 결제

## 거래소 선택 가이드 (입문 단계)

1. **소액으로 시작**: OKX 또는 Bybit (UX 친화)
2. **체계적으로 배우고 싶다**: Deribit (USDC 옵션, 가장 깊은 유동성)
3. **헤지 목적**: 보유 거래소(예: Binance)에서 같은 자산 옵션

<Quiz
  moduleId={10}
  questions={[
    {
      q: "다음 중 인버스 옵션의 특징은?",
      options: ["마진과 결제가 USD", "마진과 결제가 BTC, 페이로프 비선형", "수수료가 없음"],
      answerIndex: 1,
      explain: "인버스는 BTC로 마진/결제 → BTC 가격에 따라 USD가치가 함께 변해 페이로프 비선형.",
    },
    {
      q: "입문자에게 가장 직관적인 옵션 유형은?",
      options: ["Deribit 인버스 BTC 옵션", "USDT/USDC 리니어 옵션", "주식 옵션과 동일"],
      answerIndex: 1,
      explain: "USDT/USDC 리니어는 우리가 배운 표준 페이로프와 일치 — 직관적.",
    },
    {
      q: "BTC 옵션 만기 시간은 일반적으로?",
      options: ["한국 시간 자정", "UTC 08:00 (한국 17:00)", "미국 동부 시간 16:00"],
      answerIndex: 1,
      explain: "거의 모든 크립토 옵션 거래소가 UTC 08:00 만기.",
    },
  ]}
/>

---

🎉 **모든 모듈 완료!** 이제 Playground 의 의사결정 도구로 실제 시나리오를 시뮬레이션해보세요.
```

- [ ] **Step 2: Build + commit**

```bash
npm run build
git add content/modules/10-exchanges.mdx
git commit -m "docs(module-10): 거래소별 차이"
```

---

### Task 26: Playground — Payoff Builder

**Files:**
- Create: `app/playground/layout.tsx`
- Create: `app/playground/payoff/page.tsx`

- [ ] **Step 1: Create `app/playground/layout.tsx`**

```tsx
import { ThemeToggle } from "@/components/ThemeToggle";
import Link from "next/link";

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen px-6 py-6 max-w-2xl mx-auto pb-24">
      <header className="flex justify-between items-center mb-4">
        <Link href="/" className="text-sm text-(--color-muted)">← 홈</Link>
        <ThemeToggle />
      </header>
      <nav className="flex gap-2 mb-4 text-xs">
        <Link href="/playground/payoff" className="px-3 py-1.5 rounded-full bg-(--color-card) border border-(--color-border)">📊 페이로프</Link>
        <Link href="/playground/greeks" className="px-3 py-1.5 rounded-full bg-(--color-card) border border-(--color-border)">🔬 그릭스</Link>
        <Link href="/playground/strategy" className="px-3 py-1.5 rounded-full bg-(--color-card) border border-(--color-border)">🧭 전략</Link>
      </nav>
      {children}
    </main>
  );
}
```

- [ ] **Step 2: Create `app/playground/payoff/page.tsx`**

```tsx
"use client";
import { useState } from "react";
import { STRATEGIES } from "@/lib/strategies";
import { StrategyCard } from "@/components/StrategyCard";

export default function PayoffPlayground() {
  const [spot, setSpot] = useState(100);

  return (
    <>
      <h1 className="text-2xl font-bold mb-2">📊 페이로프 빌더</h1>
      <p className="text-sm text-(--color-muted) mb-4">
        모든 전략의 페이로프를 한 페이지에서 비교하세요. 슬라이더로 현재가를 바꾸면 모든 차트가 갱신됩니다.
      </p>

      <div className="bg-(--color-card) border border-(--color-border) rounded-xl p-4 mb-6 sticky top-2 z-10">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-(--color-muted)">현재가 기준</span>
          <span className="mono font-medium">{spot}</span>
        </div>
        <input
          type="range"
          min={50}
          max={200}
          step={1}
          value={spot}
          onChange={(e) => setSpot(Number(e.target.value))}
          className="w-full accent-(--color-accent)"
        />
      </div>

      <div className="space-y-3">
        {STRATEGIES.map((meta) => (
          <StrategyCard key={meta.id} meta={meta} spot={spot} />
        ))}
      </div>
    </>
  );
}
```

- [ ] **Step 3: Build + commit**

```bash
npm run build
git add app/playground/
git commit -m "feat(playground): payoff builder"
```

---

### Task 27: Playground — Greeks Simulator

**Files:**
- Create: `app/playground/greeks/page.tsx`

- [ ] **Step 1: Create `app/playground/greeks/page.tsx`**

```tsx
import { GreeksDashboard } from "@/components/GreeksDashboard";

export default function GreeksPlayground() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-2">🔬 그릭스 시뮬레이터</h1>
      <p className="text-sm text-(--color-muted) mb-4">
        모든 변수를 자유롭게 조정하면서 옵션 가격과 그릭이 어떻게 반응하는지 확인하세요.
      </p>
      <GreeksDashboard />

      <section className="mt-6 text-sm">
        <h2 className="text-lg font-semibold mb-2">실험해볼 시나리오</h2>
        <ol className="list-decimal pl-5 space-y-2 text-(--color-muted)">
          <li>만기를 1일까지 줄여보세요. 세타가 어떻게 변하나요? (감마도 폭주합니다)</li>
          <li>IV를 100% → 30% 로 줄여보세요. 가격이 얼마나 떨어지나요?</li>
          <li>현재가를 행사가에서 멀리 옮겨보세요. 감마가 작아집니다 (외가 옵션은 가격 변화에 둔감).</li>
          <li>콜과 풋을 같은 행사가에서 비교해보세요. 가격이 거의 같다면 ATM 근처입니다.</li>
        </ol>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Build + commit**

```bash
npm run build
git add app/playground/greeks/page.tsx
git commit -m "feat(playground): greeks simulator"
```

---

### Task 28: Playground — Strategy Decision Tool

**Files:**
- Create: `app/playground/strategy/page.tsx`

- [ ] **Step 1: Create `app/playground/strategy/page.tsx`**

```tsx
"use client";
import { useState } from "react";
import { StrategyMatrix } from "@/components/StrategyMatrix";

export default function StrategyPlayground() {
  const [spot, setSpot] = useState(100);

  return (
    <>
      <h1 className="text-2xl font-bold mb-2">🧭 전략 의사결정 도구</h1>
      <p className="text-sm text-(--color-muted) mb-4">
        시장 시각을 입력하면 추천 전략을 제시합니다. 각 카드를 눌러 페이로프를 확인하세요.
      </p>

      <div className="bg-(--color-card) border border-(--color-border) rounded-xl p-4 mb-4">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-(--color-muted)">현재가 기준</span>
          <span className="mono font-medium">{spot}</span>
        </div>
        <input
          type="range"
          min={50}
          max={200}
          step={1}
          value={spot}
          onChange={(e) => setSpot(Number(e.target.value))}
          className="w-full accent-(--color-accent)"
        />
      </div>

      <StrategyMatrix spot={spot} />
    </>
  );
}
```

- [ ] **Step 2: Build + commit**

```bash
npm run build
git add app/playground/strategy/page.tsx
git commit -m "feat(playground): strategy decision tool"
```

---

### Task 29: Cheatsheet page

**Files:**
- Create: `app/cheatsheet/page.tsx`

- [ ] **Step 1: Create `app/cheatsheet/page.tsx`**

```tsx
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Cheatsheet() {
  return (
    <main className="min-h-screen px-6 py-6 max-w-3xl mx-auto pb-24">
      <header className="flex justify-between items-center mb-4">
        <Link href="/" className="text-sm text-(--color-muted)">← 홈</Link>
        <ThemeToggle />
      </header>
      <h1 className="text-2xl font-bold mb-1">📋 한 페이지 치트시트</h1>
      <p className="text-sm text-(--color-muted) mb-6">
        모듈을 다 끝냈다면 이 페이지만 빠르게 다시 보면 됩니다.
      </p>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">옵션 핵심 4용어</h2>
        <ul className="text-sm space-y-1">
          <li><b>S</b> — 현재가</li>
          <li><b>K</b> — 행사가</li>
          <li><b>T</b> — 만기까지 시간</li>
          <li><b>σ</b> — IV (내재변동성)</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">그릭스 한 줄 요약</h2>
        <div className="text-sm space-y-1">
          <p><b>델타</b>: 가격이 1 오를 때 옵션이 얼마나 오르나 (방향성)</p>
          <p><b>감마</b>: 델타의 가속도 (ATM 만기 임박 시 폭주)</p>
          <p><b>세타</b>: 하루 지나면 줄어드는 시간가치 (매수 적, 매도 친구)</p>
          <p><b>베가</b>: IV 1% 변할 때 가격 변화 (이벤트 직전 부풀림 주의)</p>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">시장상황 → 전략</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-(--color-card)">
                <th className="border border-(--color-border) p-2"></th>
                <th className="border border-(--color-border) p-2">변동성 ↑</th>
                <th className="border border-(--color-border) p-2">변동성 →</th>
                <th className="border border-(--color-border) p-2">변동성 ↓</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th className="border border-(--color-border) p-2 bg-(--color-card)">강세</th>
                <td className="border border-(--color-border) p-2">롱콜, 불콜스프레드</td>
                <td className="border border-(--color-border) p-2">불콜스프레드, 풋매도</td>
                <td className="border border-(--color-border) p-2">커버드콜, 불풋스프레드</td>
              </tr>
              <tr>
                <th className="border border-(--color-border) p-2 bg-(--color-card)">횡보</th>
                <td className="border border-(--color-border) p-2">롱 스트래들/스트랭글</td>
                <td className="border border-(--color-border) p-2">아이언 콘도르 (소폭)</td>
                <td className="border border-(--color-border) p-2">아이언 콘도르, 숏 스트래들</td>
              </tr>
              <tr>
                <th className="border border-(--color-border) p-2 bg-(--color-card)">약세</th>
                <td className="border border-(--color-border) p-2">롱풋, 베어풋스프레드</td>
                <td className="border border-(--color-border) p-2">베어풋스프레드, 커버드콜</td>
                <td className="border border-(--color-border) p-2">베어콜스프레드</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">5가지 룰</h2>
        <ol className="text-sm space-y-2 list-decimal pl-5">
          <li>IV가 평균보다 비싸면 매도, 싸면 매수.</li>
          <li>만기 30~45일이 입문에 적합.</li>
          <li>한 트레이드 = 자본의 1~3%.</li>
          <li>매도 다리가 있는 전략은 worst-case 시뮬을 미리 그려본다.</li>
          <li>이벤트 직전 매수 = IV crush 위험.</li>
        </ol>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">손절 규칙 (예시)</h2>
        <ul className="text-sm space-y-1 list-disc pl-5">
          <li>매수 포지션: 프리미엄 -50% 시 손절</li>
          <li>크레딧 스프레드: 받은 크레딧의 2배 손실 시 청산</li>
          <li>모든 포지션: 만기 14일 미만 도달 시 재평가</li>
        </ul>
      </section>
    </main>
  );
}
```

- [ ] **Step 2: Build + commit**

```bash
npm run build
git add app/cheatsheet/page.tsx
git commit -m "feat(cheatsheet): one-page summary"
```

---

## Phase 5 — Final Deploy & QA

### Task 30: Final deploy + smoke verification

**Files:**
- (None — verification only)

- [ ] **Step 1: Run all tests**

```bash
npm test
```

Expected: All tests PASS.

- [ ] **Step 2: Type check + lint**

```bash
npx tsc --noEmit
npm run lint
```

Expected: No errors.

- [ ] **Step 3: Production build**

```bash
npm run build
```

Expected: Build succeeds. All 10 module pages + playground + cheatsheet rendered.

- [ ] **Step 4: Restart PM2 process**

```bash
pm2 restart option-study
pm2 logs option-study --lines 30 --nostream
```

Expected: `Ready in ...ms` log line, no errors.

- [ ] **Step 5: Smoke test home page**

```bash
curl -ksI https://imac.tail6f34d2.ts.net:5000/proxy/option-study/
```

Expected: `HTTP/2 200`.

- [ ] **Step 6: Smoke test module 8 (key chapter)**

```bash
curl -ks https://imac.tail6f34d2.ts.net:5000/proxy/option-study/learn/8 | grep -o "시장상황" | head -1
```

Expected: Output contains `시장상황`.

- [ ] **Step 7: Smoke test playground**

```bash
curl -ksI https://imac.tail6f34d2.ts.net:5000/proxy/option-study/playground/strategy
```

Expected: `HTTP/2 200`.

- [ ] **Step 8: Mobile UX manual check**

Open in iPhone Safari (or browser dev tools mobile mode):
- [ ] Home page loads at `https://imac.tail6f34d2.ts.net:5000/proxy/option-study/`
- [ ] Module 4 (Greeks) — slider drags smoothly, values update in real time
- [ ] Module 8 (Matrix) — buttons tap-friendly, recommendations appear, cards expand
- [ ] Theme toggle works
- [ ] Bottom nav (이전/다음) above safe area on iPhone
- [ ] Quiz submit + score display works
- [ ] Progress bar updates after completing a module

- [ ] **Step 9: Final commit**

```bash
git add -A
git commit --allow-empty -m "chore: production deploy verified"
```

- [ ] **Step 10: Verify final URL one more time**

Open `https://imac.tail6f34d2.ts.net:5000/proxy/option-study/` and confirm:
- Title is "크립토 옵션 코스"
- All 10 module cards present
- Playground links work
- Theme toggle works in both directions

---

## Self-Review Checklist (verified during plan writing)

- ✅ All 10 spec modules have a content task
- ✅ Black-Scholes + Greeks + payoffs are TDD with reference values
- ✅ Module 8 has dedicated implementation as the spec's "core integration chapter"
- ✅ basePath, port, PM2, v-gateway registration covered
- ✅ Mobile-friendly: safe-area, 44px tap targets, sticky bottom nav, slider accent colors
- ✅ Apple HIG: system theme, oklch colors mapping to systemRed/systemGreen, Pretendard, JetBrains Mono
- ✅ Progress system tested via jsdom in Vitest
- ✅ Strategy catalog → matrix recommendation function exercised in tests
- ✅ All step code blocks contain complete content (no "TBD"/"similar to")
- ✅ Smoke verification deploys early (Task 3) before content work begins
