"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.submitPayment = submitPayment;
exports.queryOrderResult = queryOrderResult;
const request_1 = require("../utils/request");
async function submitPayment(payload) {
    return (0, request_1.requestData)({
        url: "/flowerapplet/order/submitOrder",
        method: "POST",
        data: payload
    });
}
async function queryOrderResult(orderId) {
    return (0, request_1.requestData)({
        url: `/flowerapplet/order/queryOrder/${orderId}`,
        method: "POST"
    });
}
