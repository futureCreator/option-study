import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Cheatsheet() {
  return (
    <main className="min-h-screen px-6 py-6 max-w-3xl mx-auto pb-24">
      <header className="flex justify-between items-center mb-4">
        <Link href="/" className="text-sm text-(--color-muted)">← 홈</Link>
        <ThemeToggle />
      </header>
      <h1 className="text-2xl font-bold mb-1">📋 한 페이지 치트시트</h1>
      <p className="text-sm text-(--color-muted) mb-6">
        모듈을 다 끝냈다면 이 페이지만 빠르게 다시 보면 됩니다.
      </p>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">옵션 핵심 4용어</h2>
        <ul className="text-sm space-y-1">
          <li><b>S</b> — 현재가</li>
          <li><b>K</b> — 행사가</li>
          <li><b>T</b> — 만기까지 시간</li>
          <li><b>σ</b> — IV (내재변동성)</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">그릭스 한 줄 요약</h2>
        <div className="text-sm space-y-1">
          <p><b>델타</b>: 가격이 1 오를 때 옵션이 얼마나 오르나 (방향성)</p>
          <p><b>감마</b>: 델타의 가속도 (ATM 만기 임박 시 폭주)</p>
          <p><b>세타</b>: 하루 지나면 줄어드는 시간가치 (매수 적, 매도 친구)</p>
          <p><b>베가</b>: IV 1% 변할 때 가격 변화 (이벤트 직전 부풀림 주의)</p>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">시장상황 → 전략</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-(--color-card)">
                <th className="border border-(--color-border) p-2"></th>
                <th className="border border-(--color-border) p-2">변동성 ↑</th>
                <th className="border border-(--color-border) p-2">변동성 →</th>
                <th className="border border-(--color-border) p-2">변동성 ↓</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th className="border border-(--color-border) p-2 bg-(--color-card)">강세</th>
                <td className="border border-(--color-border) p-2">롱콜, 불콜스프레드</td>
                <td className="border border-(--color-border) p-2">불콜스프레드, 풋매도</td>
                <td className="border border-(--color-border) p-2">커버드콜, 불풋스프레드</td>
              </tr>
              <tr>
                <th className="border border-(--color-border) p-2 bg-(--color-card)">횡보</th>
                <td className="border border-(--color-border) p-2">롱 스트래들/스트랭글</td>
                <td className="border border-(--color-border) p-2">아이언 콘도르 (소폭)</td>
                <td className="border border-(--color-border) p-2">아이언 콘도르, 숏 스트래들</td>
              </tr>
              <tr>
                <th className="border border-(--color-border) p-2 bg-(--color-card)">약세</th>
                <td className="border border-(--color-border) p-2">롱풋, 베어풋스프레드</td>
                <td className="border border-(--color-border) p-2">베어풋스프레드, 커버드콜</td>
                <td className="border border-(--color-border) p-2">베어콜스프레드</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">5가지 룰</h2>
        <ol className="text-sm space-y-2 list-decimal pl-5">
          <li>IV가 평균보다 비싸면 매도, 싸면 매수.</li>
          <li>만기 30~45일이 입문에 적합.</li>
          <li>한 트레이드 = 자본의 1~3%.</li>
          <li>매도 다리가 있는 전략은 worst-case 시뮬을 미리 그려본다.</li>
          <li>이벤트 직전 매수 = IV crush 위험.</li>
        </ol>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">손절 규칙 (예시)</h2>
        <ul className="text-sm space-y-1 list-disc pl-5">
          <li>매수 포지션: 프리미엄 -50% 시 손절</li>
          <li>크레딧 스프레드: 받은 크레딧의 2배 손실 시 청산</li>
          <li>모든 포지션: 만기 14일 미만 도달 시 재평가</li>
        </ul>
      </section>
    </main>
  );
}
