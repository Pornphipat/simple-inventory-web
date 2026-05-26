export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  price: number;
  lastUpdated: string;
}

export type InventoryAction = 
  | { type: 'ADD_ITEM'; payload: Omit<InventoryItem, 'id' | 'lastUpdated'> }
  | { type: 'UPDATE_ITEM'; payload: InventoryItem }
  | { type: 'DELETE_ITEM'; payload: string };
