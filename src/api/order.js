"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createOrder = createOrder;
exports.updateOrder = updateOrder;
exports.fetchOrderPage = fetchOrderPage;
exports.fetchOrderDetail = fetchOrderDetail;
exports.fetchOrderFulfillment = fetchOrderFulfillment;
exports.createRefund = createRefund;
const fulfillment_1 = require("./fulfillment");
const adapters_1 = require("../utils/adapters");
const request_1 = require("../utils/request");
async function createOrder(payload) {
    const response = await (0, request_1.requestRawResponse)({
        url: "/flowerapplet/order",
        method: "POST",
        data: payload
    });
    const result = response.data;
    if (result.code !== 200) {
        throw new Error(result.msg || "ORDER_CREATE_FAILED");
    }
    const orderId = result.data || result.msg;
    if (!orderId) {
        throw new Error("ORDER_ID_EMPTY");
    }
    return orderId;
}
async function updateOrder(payload) {
    return (0, request_1.requestData)({
        url: "/flowerapplet/order/update",
        method: "PUT",
        data: payload
    });
}
async function fetchOrderPage(params) {
    const result = await (0, request_1.requestPage)({
        url: "/flowerapplet/order/list",
        method: "GET",
        data: params
    });
    return {
        ...result,
        rows: result.rows.map(adapters_1.adaptOrderSummary)
    };
}
async function fetchOrderDetail(orderId) {
    const result = await (0, request_1.requestData)({
        url: `/flowerapplet/order/${orderId}`,
        method: "GET"
    });
    const order = (0, adapters_1.adaptOrderSummary)(result);
    try {
        const fulfillmentPage = await (0, fulfillment_1.fetchOrderFulfillmentPage)({ orderId, pageNum: 1, pageSize: 1 });
        order.fulfillment = fulfillmentPage.rows[0] || null;
    }
    catch (_error) {
        order.fulfillment = null;
    }
    return order;
}
async function fetchOrderFulfillment(orderId) {
    try {
        const fulfillmentPage = await (0, fulfillment_1.fetchOrderFulfillmentPage)({ orderId, pageNum: 1, pageSize: 1 });
        return fulfillmentPage.rows[0] || null;
    }
    catch (_error) {
        return null;
    }
}
async function createRefund(payload) {
    return (0, request_1.requestData)({
        url: "/flowerapplet/orderRefund",
        method: "POST",
        data: payload
    });
}
