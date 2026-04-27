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
            formatter={(v) => (v != null ? Number(v).toFixed(2) : "")}
            labelFormatter={(l) => `만기가: ${Number(l).toFixed(0)}`}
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
