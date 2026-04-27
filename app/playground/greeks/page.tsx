import { GreeksDashboard } from "@/components/GreeksDashboard";

export default function GreeksPlayground() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-2">🔬 그릭스 시뮬레이터</h1>
      <p className="text-sm text-(--color-muted) mb-4">
        모든 변수를 자유롭게 조정하면서 옵션 가격과 그릭이 어떻게 반응하는지 확인하세요.
      </p>
      <GreeksDashboard />

      <section className="mt-6 text-sm">
        <h2 className="text-lg font-semibold mb-2">실험해볼 시나리오</h2>
        <ol className="list-decimal pl-5 space-y-2 text-(--color-muted)">
          <li>만기를 1일까지 줄여보세요. 세타가 어떻게 변하나요? (감마도 폭주합니다)</li>
          <li>IV를 100% → 30% 로 줄여보세요. 가격이 얼마나 떨어지나요?</li>
          <li>현재가를 행사가에서 멀리 옮겨보세요. 감마가 작아집니다 (외가 옵션은 가격 변화에 둔감).</li>
          <li>콜과 풋을 같은 행사가에서 비교해보세요. 가격이 거의 같다면 ATM 근처입니다.</li>
        </ol>
      </section>
    </>
  );
}
