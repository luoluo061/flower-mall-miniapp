"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const order_1 = require("../../../api/order");
const routes_1 = require("../../../constants/routes");
const status_1 = require("../../../utils/status");
Page({
    data: {
        orders: [],
        statusText: "全部"
    },
    onShow() {
        this.loadOrders();
    },
    async loadOrders() {
        try {
            const page = await (0, order_1.fetchOrderPage)({ pageNum: 1, pageSize: 10 });
            const orders = await Promise.all(page.rows.map(async (item) => {
                const detail = item.orderId ? await (0, order_1.fetchOrderDetail)(item.orderId).catch(() => item) : item;
                const fulfillment = detail.orderId ? await (0, order_1.fetchOrderFulfillment)(detail.orderId) : null;
                return {
                    ...detail,
                    fulfillment
                };
            }));
            this.setData({ orders });
        }
        catch (_error) {
            this.setData({ orders: [] });
        }
    },
    formatAmount(amount) {
        return (0, status_1.formatCurrency)(amount || 0);
    },
    openRefund(event) {
        const { orderid } = event.currentTarget.dataset;
        wx.navigateTo({ url: `${routes_1.ROUTES.orderRefund}?orderId=${orderid}` });
    },
    openPayResult(event) {
        const { orderid } = event.currentTarget.dataset;
        wx.navigateTo({ url: `${routes_1.ROUTES.payResult}?orderId=${orderid}` });
    }
});
