export type ModuleInfo = {
  id: number;
  titleKo: string;
  summaryKo: string;
  emoji: string;
};

export const MODULES: ModuleInfo[] = [
  { id: 1, titleKo: "옵션 기초", summaryKo: "Call/Put, 행사가, 만기, 프리미엄", emoji: "🎯" },
  { id: 2, titleKo: "페이로프 이해", summaryKo: "손익 다이어그램과 손익분기점", emoji: "📈" },
  { id: 3, titleKo: "옵션 가격 결정", summaryKo: "내재가치 vs 시간가치, IV", emoji: "💵" },
  { id: 4, titleKo: "그릭스", summaryKo: "델타·감마·세타·베가의 직관", emoji: "🔬" },
  { id: 5, titleKo: "단순 전략", summaryKo: "롱콜/롱풋, 커버드콜, 프로텍티브풋", emoji: "🧱" },
  { id: 6, titleKo: "스프레드", summaryKo: "수직/캘린더 스프레드", emoji: "↔️" },
  { id: 7, titleKo: "변동성 전략", summaryKo: "스트래들, 콘도르, 버터플라이", emoji: "🌪️" },
  { id: 8, titleKo: "시장상황 → 전략", summaryKo: "방향성 × 변동성 매트릭스 (핵심)", emoji: "🧭" },
  { id: 9, titleKo: "크립토 옵션 실전", summaryKo: "BTC/ETH 변동성, IV 스큐, 만기 이벤트", emoji: "🪙" },
  { id: 10, titleKo: "거래소별 차이 (부록)", summaryKo: "Deribit 인버스 vs USDT 리니어", emoji: "🏦" },
];
