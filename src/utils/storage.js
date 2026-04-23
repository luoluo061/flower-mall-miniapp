"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStorage = getStorage;
exports.setStorage = setStorage;
exports.removeStorage = removeStorage;
function getStorage(key) {
    try {
        return wx.getStorageSync(key) || null;
    }
    catch (_error) {
        return null;
    }
}
function setStorage(key, value) {
    wx.setStorageSync(key, value);
}
function removeStorage(key) {
    wx.removeStorageSync(key);
}
