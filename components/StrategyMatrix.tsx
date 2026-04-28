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
      <div className="mb-3">
        <span className="block text-xs text-(--color-muted) mb-1.5">방향성</span>
        <div className="grid grid-cols-3 gap-2">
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
      </div>
      <div className="mb-4">
        <span className="block text-xs text-(--color-muted) mb-1.5">변동성 전망</span>
        <div className="grid grid-cols-3 gap-2">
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
