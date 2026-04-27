# Crypto Options Course — Design Spec

**Date**: 2026-04-27
**Author**: blackiie9@gmail.com (via Claude)
**Project path**: `~/ocp/option-study`
**Deployment**: `https://imac.tail6f34d2.ts.net:5000/proxy/option-study`

## 1. 목적

옵션을 처음 접하는 한국어 사용자가 크립토 옵션의 개념을 체계적으로 학습하고, **시장 상황에 맞는 전략을 선택해 트레이딩할 수 있게** 도와주는 인터랙티브 학습 웹앱을 만든다.

## 2. 핵심 결정 사항

| 결정 | 선택 | 근거 |
|---|---|---|
| 인터랙티브 수준 | 미디엄 (P&L 시뮬레이터 포함) | 학습 효과와 구현 비용의 균형점 |
| 옵션 컨벤션 | USDT/USDC 리니어 기준 + 부록으로 Deribit 인버스 | 입문자에게 직관적인 표준 페이로프, 거래소 차이는 마지막에 정리 |
| 인증/계정 | 없음 (`localStorage` 진도 저장) | 학습 도구로 충분, 개발/배포 간소화 |
| 거래소 데이터 | 실시간 연동 없음 | 학습 단계에서 실시간 API는 오버킬 |
| 언어 | 한국어 | 사용자 모국어 |

## 3. 아키텍처

### 3.1 기술 스택

- **프레임워크**: Next.js 15 (App Router) + TypeScript
- **스타일**: Tailwind CSS + shadcn/ui
- **차트**: Recharts (SVG 기반, 모바일 터치 친화)
- **수학**: 자체 구현 (Black-Scholes, 그릭스) — 외부 라이브러리 불필요
- **MDX**: `@next/mdx` 로 학습 컨텐츠 작성
- **폰트**: Pretendard (UI), JetBrains Mono (수식·코드)
- **테마**: 시스템 테마 자동 감지, 라이트/다크 토글

### 3.2 배포 구조

- **위치**: `~/ocp/option-study`
- **포트**: `3104` (3100~3103은 v-gateway에서 이미 사용 중)
- **v-gateway 등록**: `~/.v-gateway/config.json` 의 `services` 배열에 다음 항목 추가:
  ```json
  {
    "name": "option-study",
    "proxy_port": 3104,
    "path": "/proxy/option-study",
    "preserve_prefix": true,
    "service_url": "/proxy/option-study/"
  }
  ```
- **Next.js 설정**: `basePath: '/proxy/option-study'` (다른 v-gateway 서비스와 동일)
- **호스트 바인딩**: `127.0.0.1:3104` (v-gateway에서만 접근)
- **프로세스 관리**: PM2 (`ecosystem.config.js`)
- **결과 URL**: `https://imac.tail6f34d2.ts.net:5000/proxy/option-study`

### 3.3 디렉토리 구조

```
~/ocp/option-study/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # 홈 (로드맵 + 진도)
│   ├── learn/
│   │   └── [id]/page.tsx           # 모듈별 학습 페이지 (1~10)
│   ├── playground/
│   │   ├── payoff/page.tsx         # 자유 페이로프 빌더
│   │   ├── greeks/page.tsx         # 그릭스 시뮬레이터
│   │   └── strategy/page.tsx       # 시장상황 → 전략 의사결정 도구
│   └── cheatsheet/page.tsx         # 한 페이지 요약
├── components/
│   ├── PayoffChart.tsx             # 손익 다이어그램
│   ├── GreeksDashboard.tsx         # 4개 그릭 동시 표시
│   ├── StrategyCard.tsx            # 전략 카드
│   ├── StrategyMatrix.tsx          # 9칸 의사결정 매트릭스
│   ├── Quiz.tsx                    # 퀴즈 컴포넌트
│   ├── ProgressTracker.tsx         # 진도 막대
│   └── ThemeToggle.tsx
├── lib/
│   ├── blackScholes.ts             # 가격 결정 + 그릭스
│   ├── strategies.ts               # 전략별 페이로프 정의
│   ├── progress.ts                 # localStorage 래퍼
│   └── format.ts                   # 숫자/통화 포맷
├── content/
│   └── modules/
│       ├── 01-basics.mdx
│       ├── 02-payoff.mdx
│       ├── 03-pricing.mdx
│       ├── 04-greeks.mdx
│       ├── 05-simple.mdx
│       ├── 06-spreads.mdx
│       ├── 07-volatility.mdx
│       ├── 08-matrix.mdx
│       ├── 09-crypto.mdx
│       └── 10-exchanges.mdx
├── public/                         # 정적 자산
├── next.config.js                  # basePath, MDX 설정
├── ecosystem.config.js             # PM2 설정
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 4. 커리큘럼 (10 모듈)

각 모듈은 **개념 설명 → 인터랙티브 시뮬레이터 → 퀴즈 (3~5문) → 체크포인트** 구조.

| # | 모듈 | 핵심 학습 내용 | 인터랙티브 요소 |
|---|---|---|---|
| 1 | 옵션 기초 | Call/Put, 행사가, 만기, 프리미엄, ITM/ATM/OTM | 행사가-현재가 비교 위젯 |
| 2 | 페이로프 이해 | 매수/매도 페이로프, 손익분기점 | 슬라이더로 만기 시 BTC 가격 조정 → 페이로프 즉시 반응 |
| 3 | 옵션 가격 결정 | 내재가치 vs 시간가치, IV의 직관 | IV 슬라이더 → 프리미엄 변화 시각화 |
| 4 | 그릭스 | 델타/감마/세타/베가 의미와 활용 | 4개 그릭 동시 표시, 파라미터 슬라이더 |
| 5 | 단순 전략 | 콜·풋 매수/매도, 커버드콜, 프로텍티브풋 | 전략별 페이로프 비교 |
| 6 | 스프레드 | 불/베어 수직 스프레드, 캘린더 스프레드 | 두 옵션 동시 시뮬레이션 |
| 7 | 변동성 전략 | 스트래들/스트랭글, 버터플라이, 콘도르 | 다리(leg) 추가/제거로 페이로프 빌드 |
| 8 | **시장상황 → 전략 매트릭스** | 방향성 × 변동성 → 추천 전략 | 9칸 매트릭스 의사결정 도구 |
| 9 | 크립토 옵션 실전 | BTC/ETH 변동성 특성, 만기 이벤트, IV 스큐 | 과거 메이저 이벤트 IV 변화 차트 |
| 10 | 거래소별 차이 (부록) | Deribit 인버스 vs USDT 리니어, OKX/Binance | 인버스 vs 리니어 페이로프 비교 |

### 4.1 모듈 8 — 핵심 통합 챕터

이 챕터가 사용자 요구사항의 핵심이다.

**입력**:
- 방향성 전망: 강세 / 약세 / 횡보
- 변동성 전망: 상승 / 유지 / 하락

**출력**:
- 9칸 매트릭스에서 추천 전략 2~3개 표시
- 각 전략 카드 클릭 시 다음을 한 화면에 노출:
  - 페이로프 다이어그램
  - 핵심 그릭스
  - "이럴 때 쓴다" 시나리오
  - 최대 손익 / 최대 손실
  - 슬라이더로 행사가/만기 조정 → 손익 즉시 재계산

**예시 매트릭스**:

| | 변동성 ↑ | 변동성 → | 변동성 ↓ |
|---|---|---|---|
| **강세** | Long Call, Bull Call Spread | Bull Call Spread, Cash-Secured Put | Covered Call, Short Put |
| **횡보** | Long Straddle | Iron Condor (소폭) | Short Straddle, Iron Condor |
| **약세** | Long Put, Bear Put Spread | Bear Put Spread, Covered Call | Short Call, Bear Call Spread |

## 5. 디자인 원칙 (Apple HIG 준수)

### 5.1 모바일 UX

- **Thumb Zone**: 주요 액션(다음/이전, 슬라이더)을 화면 하단 60%에 배치
- **Safe Area**: iOS 노치/홈 인디케이터 고려 (`env(safe-area-inset-*)`)
- **Dynamic Type**: 시스템 폰트 크기 반영
- **터치 슬라이더**: 큼지막한 thumb (44pt 이상), 시각 피드백
- **세로 스크롤 우선**: 좌우 스와이프로 모듈 간 이동
- **Bottom Sheet**: 전략 상세는 화면 하단에서 올라오는 시트로

### 5.2 시각 디자인

- 시스템 라이트/다크 테마 자동 감지
- 서브틀한 그림자, 과한 글래스모피즘 지양
- 색상은 의미 기반: 손실 = 빨강 (HIG systemRed), 이익 = 초록 (HIG systemGreen)
- 차트는 다크 모드에서도 가독성 보장

### 5.3 폰트 적용

```css
/* Pretendard via @fontsource or CDN */
font-family: Pretendard, -apple-system, system-ui, sans-serif;

/* 수식/코드 */
font-family: "JetBrains Mono", monospace;
```

## 6. 학습 진도 시스템

`localStorage` 키 구조:
```ts
type Progress = {
  modules: Record<number, {
    readTheory: boolean;
    usedSimulator: boolean;
    quizScore: number; // 0~100
    completedAt: string | null; // ISO timestamp
  }>;
  preferences: {
    theme: 'light' | 'dark' | 'system';
  };
};
```

**모듈 완료 기준**:
- `readTheory === true` 그리고
- `usedSimulator === true` 그리고
- `quizScore >= 80`

**잠금/해제**: 다음 모듈은 이전 완료 시 자동 해제. 단, "이론만 보기" 우회 옵션은 항상 노출 (강제 X).

## 7. 핵심 알고리즘

### 7.1 Black-Scholes (lib/blackScholes.ts)

```ts
export function bsPrice(opts: {
  type: 'call' | 'put';
  S: number;       // 현재가
  K: number;       // 행사가
  T: number;       // 잔존만기 (년)
  r: number;       // 무위험이자율
  sigma: number;   // IV
}): number;

export function greeks(opts): {
  delta: number;
  gamma: number;
  theta: number; // 일일
  vega: number;  // IV 1% 변동당
};
```

표준 정규분포 CDF는 Abramowitz & Stegun 7.1.26 근사 사용 (외부 의존성 X).

### 7.2 전략 페이로프 (lib/strategies.ts)

전략은 다리(leg)들의 합으로 표현:

```ts
type Leg = {
  type: 'call' | 'put';
  side: 'long' | 'short';
  K: number;
  premium: number;
  qty: number;
};

type Strategy = {
  id: string;
  nameKo: string;
  legs: Leg[];
  marketView: { direction: 'bull'|'bear'|'neutral'; vol: 'up'|'flat'|'down' }[];
};

export function payoffAt(strategy: Strategy, ST: number): number;
export function payoffCurve(strategy: Strategy, range: [number, number], steps?: number): {x: number, y: number}[];
```

## 8. 비기능 요구사항

- **성능**: 첫 페이지 로드 < 2초 (3G), 인터랙션 응답 < 16ms
- **접근성**: 키보드 네비게이션, ARIA 레이블, 색상 외 정보 전달
- **빌드 산출물**: `next build` → `.next/` (Next.js 서버 모드, PM2로 `next start`)
- **로깅**: 진도 데이터는 클라이언트만, 서버 로그는 PM2 stdout
- **테스트**: 핵심 수식 (Black-Scholes, 페이로프 계산) 은 단위 테스트 (Vitest). UI 컴포넌트는 시각 QA 우선.

## 9. 범위 외 (YAGNI)

- ❌ 사용자 인증 / 계정 시스템
- ❌ 실시간 거래소 API 연동
- ❌ 백테스트 엔진
- ❌ 실거래 연동
- ❌ 소셜 기능 (댓글, 공유)
- ❌ 다국어 지원 (한국어만)
- ❌ PWA 오프라인 동작 (단, 추후 추가 가능 구조로)

## 10. 마일스톤 (구현 계획에서 상세화)

1. **M1**: 프로젝트 스캐폴딩 + v-gateway 등록 + "Hello" 페이지 배포 검증
2. **M2**: 핵심 라이브러리 (Black-Scholes, 페이로프) + 차트 컴포넌트
3. **M3**: 모듈 1~4 (기초 + 그릭스) 컨텐츠 + 시뮬레이터
4. **M4**: 모듈 5~7 (전략 페이로프) + Playground 페이지
5. **M5**: 모듈 8 (의사결정 매트릭스) — 핵심 통합 챕터
6. **M6**: 모듈 9~10 (크립토 실전 + 거래소 부록)
7. **M7**: 진도 시스템, 퀴즈, 폴리싱, 모바일 QA

## 11. 성공 기준

- 사용자가 처음부터 끝까지 완주했을 때 "어느 시장 상황에 어떤 전략을 써야 할지" 자신 있게 답할 수 있다.
- 모바일 (iPhone Safari, Android Chrome) 에서 모든 인터랙션이 매끄럽게 동작한다.
- `https://imac.tail6f34d2.ts.net:5000/proxy/option-study` 로 외부 접속이 정상 동작한다.
