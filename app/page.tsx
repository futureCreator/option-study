import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-8 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">크립토 옵션 코스</h1>
        <ThemeToggle />
      </div>
      <p className="text-(--color-muted)">곧 출시됩니다.</p>
    </main>
  );
}
