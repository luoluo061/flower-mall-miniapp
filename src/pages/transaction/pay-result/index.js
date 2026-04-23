"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const transaction_1 = require("../../../api/transaction");
const pending_apis_1 = require("../../../constants/pending-apis");
const adapters_1 = require("../../../utils/adapters");
const request_1 = require("../../../utils/request");
function normalizeQueryMessage(error) {
    const message = (0, request_1.formatRequestError)(error);
    if (message.includes("Wrong HttpStatusCode[404]") && message.includes("api.mch.weixin.qq.com")) {
        return "微信支付交易尚未生成或尚未支付。请先在提交支付页请求支付参数，再刷新订单状态。";
    }
    return message;
}
Page({
    data: {
        orderId: "",
        resultText: "尚未查询",
        pending: pending_apis_1.PENDING_API_GROUPS.transaction
    },
    onLoad(query) {
        this.setData({ orderId: query.orderId || "" });
    },
    async refreshStatus() {
        try {
            const result = await (0, transaction_1.queryOrderResult)(this.data.orderId);
            this.setData({ resultText: JSON.stringify((0, adapters_1.adaptOrderSummary)(result), null, 2) });
        }
        catch (error) {
            this.setData({ resultText: `支付结果查询未完成：${normalizeQueryMessage(error)}` });
        }
    }
});
