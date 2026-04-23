"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const order_1 = require("../../../api/order");
const transaction_1 = require("../../../api/transaction");
const routes_1 = require("../../../constants/routes");
const adapters_1 = require("../../../utils/adapters");
const request_1 = require("../../../utils/request");
const toast_1 = require("../../../utils/toast");
Page({
    data: {
        orderId: "",
        orderNumber: "",
        responseText: "订单已创建，尚未提交支付参数。"
    },
    async onLoad(query) {
        const orderId = String(query.orderId || "");
        this.setData({ orderId });
        if (!orderId) {
            this.setData({ responseText: "缺少 orderId，无法提交支付。" });
            return;
        }
        try {
            const detail = await (0, order_1.fetchOrderDetail)(orderId);
            this.setData({
                orderNumber: detail.orderNumber || detail.orderNo || "",
                responseText: "订单详情已加载，可以继续请求支付参数。"
            });
        }
        catch (error) {
            this.setData({
                responseText: `订单详情加载失败：${(0, request_1.formatRequestError)(error)}`
            });
        }
    },
    async submitPay() {
        try {
            if (!this.data.orderId) {
                (0, toast_1.showError)("当前缺少 orderId，无法提交支付");
                return;
            }
            const result = await (0, transaction_1.submitPayment)((0, adapters_1.buildPaymentSubmitPayload)(this.data.orderId));
            this.setData({
                responseText: JSON.stringify(result, null, 2)
            });
            (0, toast_1.showSuccess)("已获取支付参数");
        }
        catch (error) {
            const message = (0, request_1.formatRequestError)(error);
            this.setData({
                responseText: `支付参数获取失败：${message}`
            });
            (0, toast_1.showError)("支付参数获取失败，请查看页面错误详情");
        }
    },
    openPayResult() {
        wx.navigateTo({ url: `${routes_1.ROUTES.payResult}?orderId=${encodeURIComponent(String(this.data.orderId))}` });
    }
});
