import { STORAGE_KEYS } from "../constants/storage";
import type { CartItem } from "../types/domain";
import { getStorage, setStorage } from "../utils/storage";

let draftItems = getStorage<CartItem[]>(STORAGE_KEYS.cartDraft) || [];

export function getCartDraft() {
  return draftItems;
}

export function saveCartDraft(items: CartItem[]) {
  draftItems = items;
  setStorage(STORAGE_KEYS.cartDraft, items);
}

export function upsertCartDraft(item: CartItem) {
  const exists = draftItems.find((current) => current.productId === item.productId && current.skuId === item.skuId);
  if (exists) {
    exists.quantity += item.quantity;
  } else {
    draftItems = [...draftItems, item];
  }
  saveCartDraft(draftItems);
}
