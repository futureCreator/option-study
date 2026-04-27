"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="테마 전환"
      className="px-3 py-2 rounded-lg border border-(--color-border) bg-(--color-card) text-sm"
    >
      {isDark ? "☀️ 라이트" : "🌙 다크"}
    </button>
  );
}
