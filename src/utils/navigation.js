"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openPage = openPage;
exports.openTab = openTab;
function openPage(url) {
    wx.navigateTo({ url });
}
function openTab(url) {
    wx.switchTab({ url });
}
