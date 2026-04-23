"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchCoupons = fetchCoupons;
async function fetchCoupons() {
    return Promise.resolve([
        {
            id: 1,
            title: "首单立减券",
            amountText: "满 199 减 20",
            statusText: "待接真实 coupon 接口"
        }
    ]);
}
