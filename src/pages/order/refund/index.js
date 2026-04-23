"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const member_1 = require("../../../api/member");
const order_1 = require("../../../api/order");
const auth_1 = require("../../../store/auth");
const adapters_1 = require("../../../utils/adapters");
const toast_1 = require("../../../utils/toast");
Page({
    data: {
        orderId: "",
        reason: ""
    },
    onLoad(query) {
        this.setData({ orderId: String(query.orderId || "") });
    },
    onReasonInput(event) {
        this.setData({ reason: event.detail.value });
    },
    async submitRefund() {
        try {
            const authState = (0, auth_1.getAuthState)();
            const currentProfile = authState.profile || await (0, member_1.fetchCurrentProfile)().catch(() => null);
            if (currentProfile) {
                (0, auth_1.setProfile)(currentProfile);
            }
            await (0, order_1.createRefund)((0, adapters_1.buildRefundPayload)({
                orderId: this.data.orderId,
                userId: currentProfile?.userId,
                reason: this.data.reason || "用户主动申请退款"
            }));
            (0, toast_1.showSuccess)("退款申请已提交");
            wx.navigateBack();
        }
        catch (_error) {
            (0, toast_1.showError)("退款申请失败，请确认订单和登录态是否有效");
        }
    }
});
