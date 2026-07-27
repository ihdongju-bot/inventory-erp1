import type { InventoryItem } from "@/types/inventory";

export const initialInventory: InventoryItem[] = [
  {
    id: "1",
    name: "A4 복사용지",
    category: "사무용품",
    quantity: 120,
    unitPrice: 4500,
  },
  {
    id: "2",
    name: "무선 마우스",
    category: "IT기기",
    quantity: 35,
    unitPrice: 28000,
  },
  {
    id: "3",
    name: "포장 박스 (중)",
    category: "포장재",
    quantity: 8,
    unitPrice: 1200,
  },
  {
    id: "4",
    name: "볼펜 (검정)",
    category: "사무용품",
    quantity: 240,
    unitPrice: 800,
  },
  {
    id: "5",
    name: "USB-C 케이블",
    category: "IT기기",
    quantity: 52,
    unitPrice: 15000,
  },
];

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
  }).format(value);
}
