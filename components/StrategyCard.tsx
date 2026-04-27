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
