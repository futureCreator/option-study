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
    expect(payoffAt(s, 90)).toBeCloseTo(-3);
    expect(payoffAt(s, 105)).toBeCloseTo(2);
    expect(payoffAt(s, 120)).toBeCloseTo(7);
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
