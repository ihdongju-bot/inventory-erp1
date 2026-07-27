# 재고 관리 ERP

Next.js(App Router), TypeScript, Tailwind CSS로 구성된 재고 관리 프로그램 기본 프로젝트입니다.

## 시작하기

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열면 재고 대시보드를 확인할 수 있습니다.

## 프로젝트 구조

```
src/
├── app/
│   ├── globals.css      # 전역 스타일 (Tailwind)
│   ├── layout.tsx       # 루트 레이아웃
│   └── page.tsx         # 메인 대시보드 페이지
├── components/
│   └── InventoryDashboard.tsx  # 재고 대시보드 UI
├── lib/
│   └── inventory-data.ts       # 샘플 데이터 및 유틸
└── types/
    └── inventory.ts            # 재고 관련 타입 정의
```

## 주요 기능

- 품목명, 카테고리, 수량, 단가 표시
- 입고 / 출고 버튼으로 재고 수량 조정
- 품목 검색 및 재고 요약 카드
- 재고 부족 상태 표시

## 기술 스택

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
