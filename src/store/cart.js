"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCartDraft = getCartDraft;
exports.saveCartDraft = saveCartDraft;
exports.upsertCartDraft = upsertCartDraft;
const storage_1 = require("../constants/storage");
const storage_2 = require("../utils/storage");
let draftItems = (0, storage_2.getStorage)(storage_1.STORAGE_KEYS.cartDraft) || [];
function getCartDraft() {
    return draftItems;
}
function saveCartDraft(items) {
    draftItems = items;
    (0, storage_2.setStorage)(storage_1.STORAGE_KEYS.cartDraft, items);
}
function upsertCartDraft(item) {
    const exists = draftItems.find((current) => current.productId === item.productId && current.skuId === item.skuId);
    if (exists) {
        exists.quantity += item.quantity;
    }
    else {
        draftItems = [...draftItems, item];
    }
    saveCartDraft(draftItems);
}
