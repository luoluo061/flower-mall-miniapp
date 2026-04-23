"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const coupon_1 = require("../../api/coupon");
const pending_apis_1 = require("../../constants/pending-apis");
Page({
    data: {
        coupons: [],
        pending: pending_apis_1.PENDING_API_GROUPS.coupon
    },
    onShow() {
        this.loadCoupons();
    },
    async loadCoupons() {
        const coupons = await (0, coupon_1.fetchCoupons)();
        this.setData({ coupons });
    }
});
