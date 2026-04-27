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
