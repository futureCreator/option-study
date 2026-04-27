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
