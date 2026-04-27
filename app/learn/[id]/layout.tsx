import { ThemeToggle } from "@/components/ThemeToggle";
import Link from "next/link";

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen px-6 py-6 max-w-2xl mx-auto">
      <header className="flex justify-between items-center mb-4">
        <Link href="/" className="text-sm text-(--color-muted)">← 홈</Link>
        <ThemeToggle />
      </header>
      {children}
    </main>
  );
}
