"use client";
import { useEffect, useState } from "react";
import { completedCount, TOTAL_MODULES } from "@/lib/progress";

export function ProgressTracker() {
  const [done, setDone] = useState(0);

  useEffect(() => {
    setDone(completedCount());
    const onStorage = () => setDone(completedCount());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const pct = (done / TOTAL_MODULES) * 100;

  return (
    <div className="my-4">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-(--color-muted)">학습 진도</span>
        <span className="mono font-medium">
          {done} / {TOTAL_MODULES}
        </span>
      </div>
      <div className="w-full h-2 bg-(--color-card) rounded-full overflow-hidden">
        <div
          className="h-full bg-(--color-accent) transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
