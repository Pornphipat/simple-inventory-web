import { useState, useEffect } from 'react';
import type { InventoryItem } from '../types';

const STORAGE_KEY = 'inventory_data';

const initialData: InventoryItem[] = [
  {
    id: '1',
    name: 'Laptop Pro 14',
    sku: 'LAP-001',
    category: 'Electronics',
    quantity: 15,
    price: 1299.99,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Wireless Mouse',
    sku: 'MOU-002',
    category: 'Accessories',
    quantity: 50,
    price: 29.99,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Mechanical Keyboard',
    sku: 'KEY-003',
    category: 'Accessories',
    quantity: 5,
    price: 89.99,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '4',
    name: '27-inch Monitor',
    sku: 'MON-004',
    category: 'Electronics',
    quantity: 8,
    price: 349.99,
    lastUpdated: new Date().toISOString(),
  },
];

export const useInventory = () => {
  const [items, setItems] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse inventory data', e);
        return initialData;
      }
    }
    return initialData;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (item: Omit<InventoryItem, 'id' | 'lastUpdated'>) => {
    const newItem: InventoryItem = {
      ...item,
      id: crypto.randomUUID(),
      lastUpdated: new Date().toISOString(),
    };
    setItems((prev) => [newItem, ...prev]);
  };

  const updateItem = (updatedItem: InventoryItem) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === updatedItem.id
          ? { ...updatedItem, lastUpdated: new Date().toISOString() }
          : item
      )
    );
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return {
    items,
    addItem,
    updateItem,
    deleteItem,
  };
};
