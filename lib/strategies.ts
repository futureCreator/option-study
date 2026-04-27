export type OptionType = "call" | "put";
export type Side = "long" | "short";
export type Direction = "bull" | "bear" | "neutral";
export type VolView = "up" | "flat" | "down";

export type Leg = {
  type: OptionType | "spot";
  side: Side;
  K: number;
  premium: number;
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
  width?: number;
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
