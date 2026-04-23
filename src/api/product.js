"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchCategories = fetchCategories;
exports.fetchProductsByCategory = fetchProductsByCategory;
exports.fetchProductPage = fetchProductPage;
exports.fetchProductById = fetchProductById;
exports.fetchSkuPage = fetchSkuPage;
exports.fetchProductDetailBySkuId = fetchProductDetailBySkuId;
const adapters_1 = require("../utils/adapters");
const request_1 = require("../utils/request");
async function fetchCategories() {
    const result = await (0, request_1.requestData)({
        url: "/flowerapplet/category/allList",
        method: "GET",
        requiresAuth: false
    });
    return result.map(adapters_1.adaptCategory);
}
async function fetchProductsByCategory(categoryId, pageNum = 1, pageSize = 10) {
    const result = await (0, request_1.requestData)({
        url: `/flowerapplet/product/queryCategory/${categoryId}/${pageNum}/${pageSize}`,
        method: "GET"
    });
    return result.map(adapters_1.adaptProduct);
}
async function fetchProductPage(params) {
    const result = await (0, request_1.requestPage)({
        url: "/flowerapplet/product/list",
        method: "GET",
        data: params
    });
    return {
        ...result,
        rows: result.rows.map(adapters_1.adaptProduct)
    };
}
async function fetchProductById(id) {
    const result = await (0, request_1.requestData)({
        url: `/flowerapplet/product/${id}`,
        method: "GET"
    });
    return (0, adapters_1.adaptProduct)(result);
}
async function fetchSkuPage(params) {
    const result = await (0, request_1.requestPage)({
        url: "/flowerapplet/sku/list",
        method: "GET",
        data: params
    });
    return {
        ...result,
        rows: result.rows.map(adapters_1.adaptSku)
    };
}
async function fetchProductDetailBySkuId(skuId) {
    const result = await (0, request_1.requestData)({
        url: `/flowerapplet/productDetail/getInfoBySkuId/${skuId}`,
        method: "GET"
    });
    return (0, adapters_1.adaptProductDetail)(result);
}
