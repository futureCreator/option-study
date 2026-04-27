"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { markRead, isModuleComplete, TOTAL_MODULES } from "@/lib/progress";

type Props = {
  current: number;
};

export function ModuleNav({ current }: Props) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    markRead(current);
    setDone(isModuleComplete(current));
  }, [current]);

  const prev = current > 1 ? current - 1 : null;
  const next = current < TOTAL_MODULES ? current + 1 : null;

  return (
    <nav className="sticky bottom-0 left-0 right-0 -mx-6 px-6 py-3 bg-(--color-bg)/95 backdrop-blur border-t border-(--color-border) flex justify-between items-center"
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 12px)" }}>
      {prev ? (
        <Link href={`/learn/${prev}`} className="text-sm text-(--color-accent)">
          ← 이전
        </Link>
      ) : (
        <span />
      )}
      <span className="text-xs text-(--color-muted)">
        {current} / {TOTAL_MODULES} {done ? "✅" : ""}
      </span>
      {next ? (
        <Link href={`/learn/${next}`} className="text-sm text-(--color-accent)">
          다음 →
        </Link>
      ) : (
        <Link href={`/playground/strategy`} className="text-sm text-(--color-accent)">
          전략 도구로 →
        </Link>
      )}
    </nav>
  );
}
