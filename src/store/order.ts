import type { OrderDraft } from "../types/domain";

let currentDraft: OrderDraft = { items: [] };
let lastOrderId = "";

export function setOrderDraft(draft: OrderDraft) {
  currentDraft = draft;
}

export function getOrderDraft() {
  return currentDraft;
}

export function setLastOrderId(orderId: string) {
  lastOrderId = orderId;
}

export function getLastOrderId() {
  return lastOrderId;
}
