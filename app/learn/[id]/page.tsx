import { notFound } from "next/navigation";
import { ModuleNav } from "@/components/ModuleNav";
import { MODULES } from "@/lib/modules";

const loaders: Record<number, () => Promise<{ default: React.ComponentType }>> = {
  1: () => import("@/content/modules/01-basics.mdx"),
  2: () => import("@/content/modules/02-payoff.mdx"),
  3: () => import("@/content/modules/03-pricing.mdx"),
  4: () => import("@/content/modules/04-greeks.mdx"),
  5: () => import("@/content/modules/05-simple.mdx"),
  6: () => import("@/content/modules/06-spreads.mdx"),
  7: () => import("@/content/modules/07-volatility.mdx"),
  8: () => import("@/content/modules/08-matrix.mdx"),
  9: () => import("@/content/modules/09-crypto.mdx"),
  10: () => import("@/content/modules/10-exchanges.mdx"),
};

export async function generateStaticParams() {
  return MODULES.map((m) => ({ id: String(m.id) }));
}

export default async function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = Number(id);
  const meta = MODULES.find((m) => m.id === n);
  const loader = loaders[n];
  if (!meta || !loader) return notFound();

  const Mod = (await loader()).default;

  return (
    <article className="prose prose-sm max-w-none pb-24">
      <header className="mb-4">
        <p className="text-xs text-(--color-muted) mono">모듈 {String(n).padStart(2, "0")}</p>
        <h1 className="text-2xl font-bold m-0">
          {meta.emoji} {meta.titleKo}
        </h1>
      </header>
      <Mod />
      <ModuleNav current={n} />
    </article>
  );
}
