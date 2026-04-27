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
