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
