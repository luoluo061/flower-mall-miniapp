"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchPickAddrPage = fetchPickAddrPage;
exports.fetchDeliveryPage = fetchDeliveryPage;
exports.fetchOrderFulfillmentPage = fetchOrderFulfillmentPage;
const adapters_1 = require("../utils/adapters");
const request_1 = require("../utils/request");
async function fetchPickAddrPage(params) {
    const result = await (0, request_1.requestPage)({
        url: "/flowerApplet/pickAddr/list",
        method: "GET",
        data: params
    });
    return {
        ...result,
        rows: result.rows.map(adapters_1.adaptAddress)
    };
}
async function fetchDeliveryPage(params) {
    const result = await (0, request_1.requestPage)({
        url: "/flowerapplet/delivery/list",
        method: "GET",
        data: params
    });
    return {
        ...result,
        rows: result.rows.map(adapters_1.adaptDelivery)
    };
}
async function fetchOrderFulfillmentPage(params) {
    const result = await (0, request_1.requestPage)({
        url: "/flower/orderDvy/list",
        method: "GET",
        data: params
    });
    return {
        ...result,
        rows: result.rows.map(adapters_1.adaptFulfillment).filter((item) => Boolean(item))
    };
}
