import { InventoryItem } from '../types';

export const saveInventoryItem = (item: InventoryItem): void => {
  const items = getInventoryItems();
  const existingIndex = items.findIndex(i => i.id === item.id);
  
  if (existingIndex >= 0) {
    items[existingIndex] = item;
  } else {
    items.push(item);
  }
  
  localStorage.setItem('inventoryItems', JSON.stringify(items));
};

export const getInventoryItems = (): InventoryItem[] => {
  return JSON.parse(localStorage.getItem('inventoryItems') || '[]');
};

export const getInventoryItemById = (id: string): InventoryItem | undefined => {
  const items = getInventoryItems();
  return items.find(i => i.id === id);
};

export const getLowStockItems = (): InventoryItem[] => {
  const items = getInventoryItems();
  return items.filter(i => i.quantity <= i.minThreshold);
};

export const updateInventoryQuantity = (id: string, quantity: number): void => {
  const items = getInventoryItems();
  const item = items.find(i => i.id === id);
  if (item) {
    item.quantity = quantity;
    if (quantity > item.minThreshold) {
      item.lastRestocked = new Date().toISOString();
    }
    saveInventoryItem(item);
  }
};

export const deleteInventoryItem = (id: string): void => {
  const items = getInventoryItems();
  const filtered = items.filter(i => i.id !== id);
  localStorage.setItem('inventoryItems', JSON.stringify(filtered));
};
