"use client";

import { useMemo, useState } from "react";
import { formatCurrency, initialInventory } from "@/lib/inventory-data";
import type { InventoryItem, StockAction } from "@/types/inventory";

const STOCK_STEP = 1;

function getStockStatus(quantity: number) {
  if (quantity <= 10) {
    return { label: "부족", className: "bg-red-100 text-red-700" };
  }
  if (quantity <= 30) {
    return { label: "주의", className: "bg-amber-100 text-amber-700" };
  }
  return { label: "정상", className: "bg-emerald-100 text-emerald-700" };
}

export default function InventoryDashboard() {
  const [items, setItems] = useState<InventoryItem[]>(initialInventory);
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return items;

    return items.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword),
    );
  }, [items, search]);

  const summary = useMemo(() => {
    const totalItems = items.length;
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalValue = items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0,
    );
    const lowStockCount = items.filter((item) => item.quantity <= 10).length;

    return { totalItems, totalQuantity, totalValue, lowStockCount };
  }, [items]);

  const handleStockChange = (id: string, action: StockAction) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        const nextQuantity =
          action === "in"
            ? item.quantity + STOCK_STEP
            : Math.max(0, item.quantity - STOCK_STEP);

        return { ...item, quantity: nextQuantity };
      }),
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-medium text-brand-600">Inventory ERP</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              재고 관리 대시보드
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              품목별 재고 현황을 확인하고 입출고를 처리하세요.
            </p>
          </div>
          <div className="relative w-full sm:max-w-xs">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="품목명 또는 카테고리 검색"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard label="등록 품목" value={`${summary.totalItems}개`} />
          <SummaryCard
            label="총 재고 수량"
            value={`${summary.totalQuantity.toLocaleString("ko-KR")}개`}
          />
          <SummaryCard
            label="총 재고 가치"
            value={formatCurrency(summary.totalValue)}
          />
          <SummaryCard
            label="재고 부족"
            value={`${summary.lowStockCount}개`}
            highlight={summary.lowStockCount > 0}
          />
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-4">
            <h2 className="text-lg font-semibold text-slate-900">품목 목록</h2>
            <p className="mt-1 text-sm text-slate-500">
              총 {filteredItems.length}개 품목이 표시됩니다.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    품목명
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    카테고리
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                    수량
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                    단가
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                    재고 가치
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wide text-slate-500">
                    상태
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wide text-slate-500">
                    입출고
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredItems.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-sm text-slate-500"
                    >
                      검색 결과가 없습니다.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => {
                    const status = getStockStatus(item.quantity);

                    return (
                      <tr
                        key={item.id}
                        className="transition hover:bg-slate-50/80"
                      >
                        <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">
                          {item.name}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                          <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                            {item.category}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-semibold tabular-nums text-slate-900">
                          {item.quantity.toLocaleString("ko-KR")}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-right text-sm tabular-nums text-slate-600">
                          {formatCurrency(item.unitPrice)}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-right text-sm tabular-nums text-slate-600">
                          {formatCurrency(item.quantity * item.unitPrice)}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-center">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                          >
                            {status.label}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleStockChange(item.id, "in")}
                              className="rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
                            >
                              입고
                            </button>
                            <button
                              type="button"
                              onClick={() => handleStockChange(item.id, "out")}
                              disabled={item.quantity === 0}
                              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              출고
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p
        className={`mt-2 text-2xl font-bold tracking-tight ${
          highlight ? "text-red-600" : "text-slate-900"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
