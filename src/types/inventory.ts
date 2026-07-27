export type InventoryItem = {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unitPrice: number;
};

export type StockAction = "in" | "out";
