"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.showError = showError;
exports.showSuccess = showSuccess;
function showError(message) {
    wx.showToast({
        title: message,
        icon: "none"
    });
}
function showSuccess(message) {
    wx.showToast({
        title: message,
        icon: "success"
    });
}
