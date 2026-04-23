"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setOrderDraft = setOrderDraft;
exports.getOrderDraft = getOrderDraft;
exports.setLastOrderId = setLastOrderId;
exports.getLastOrderId = getLastOrderId;
let currentDraft = { items: [] };
let lastOrderId = "";
function setOrderDraft(draft) {
    currentDraft = draft;
}
function getOrderDraft() {
    return currentDraft;
}
function setLastOrderId(orderId) {
    lastOrderId = orderId;
}
function getLastOrderId() {
    return lastOrderId;
}
