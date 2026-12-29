import { useSyncExternalStore } from 'react';
import { getProduct } from './products';

/** Products a visitor has collected for one enquiry. Kept in this browser only. */
export interface EnquiryItem {
  id: string;
  quantity: string;
}

const KEY = 'synat-enquiry-list';
const listeners = new Set<() => void>();
let items: EnquiryItem[] = load();

function load(): EnquiryItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((x) => x && typeof x.id === 'string' && getProduct(x.id))
      .map((x) => ({ id: x.id, quantity: typeof x.quantity === 'string' ? x.quantity : '' }));
  } catch {
    return [];
  }
}

function save(next: EnquiryItem[]) {
  items = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private browsing: the list still works until the tab is closed.
  }
  listeners.forEach((listener) => listener());
}

// Keep several open tabs in step.
window.addEventListener('storage', (event) => {
  if (event.key !== KEY) return;
  items = load();
  listeners.forEach((listener) => listener());
});

export const enquiryList = {
  add: (id: string, quantity = '') => {
    if (items.some((x) => x.id === id)) {
      if (quantity) enquiryList.setQuantity(id, quantity);
    } else save([...items, { id, quantity }]);
  },
  remove: (id: string) => save(items.filter((x) => x.id !== id)),
  setQuantity: (id: string, quantity: string) => save(items.map((x) => (x.id === id ? { ...x, quantity } : x))),
  clear: () => save([]),
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useEnquiryList = () => useSyncExternalStore(subscribe, () => items);
