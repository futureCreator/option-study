import { ThemeToggle } from "@/components/ThemeToggle";
import Link from "next/link";

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen px-6 py-6 max-w-2xl mx-auto pb-24">
      <header className="flex justify-between items-center mb-4">
        <Link href="/" className="text-sm text-(--color-muted)">← 홈</Link>
        <ThemeToggle />
      </header>
      <nav className="flex gap-2 mb-4 text-xs">
        <Link href="/playground/payoff" className="px-3 py-1.5 rounded-full bg-(--color-card) border border-(--color-border)">📊 페이로프</Link>
        <Link href="/playground/greeks" className="px-3 py-1.5 rounded-full bg-(--color-card) border border-(--color-border)">🔬 그릭스</Link>
        <Link href="/playground/strategy" className="px-3 py-1.5 rounded-full bg-(--color-card) border border-(--color-border)">🧭 전략</Link>
      </nav>
      {children}
    </main>
  );
}
