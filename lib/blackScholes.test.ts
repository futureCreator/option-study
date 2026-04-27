import { describe, it, expect } from "vitest";
import { bsPrice, normCdf, greeks } from "./blackScholes";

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

describe("greeks", () => {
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
