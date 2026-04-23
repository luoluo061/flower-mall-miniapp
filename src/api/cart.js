"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchCart = fetchCart;
exports.addCartItem = addCartItem;
exports.updateCartItem = updateCartItem;
exports.removeCartItems = removeCartItems;
const adapters_1 = require("../utils/adapters");
const request_1 = require("../utils/request");
async function fetchCart(userId) {
    const result = await (0, request_1.requestData)({
        url: `/flowerapplet/basket/CartItem/${userId}`,
        method: "GET"
    });
    const normalizedItems = result.folwerBasketVos || result.shopCartItems || result.items || [];
    try {
        console.info("[cart:adapted]", {
            basketCount: result.basketCount,
            productTotalAmount: result.productTotalAmount,
            rawItemCount: normalizedItems.length
        });
    }
    catch (_error) {
        // Ignore console failures in restricted runtimes.
    }
    return {
        basketCount: result.basketCount,
        productTotalAmount: result.productTotalAmount,
        items: normalizedItems.map(adapters_1.adaptCartItem)
    };
}
async function addCartItem(payload) {
    return (0, request_1.requestData)({
        url: "/flowerapplet/basket",
        method: "POST",
        data: payload
    });
}
async function updateCartItem(payload) {
    return (0, request_1.requestData)({
        url: "/flowerapplet/basket",
        method: "PUT",
        data: payload
    });
}
async function removeCartItems(ids) {
    return (0, request_1.requestData)({
        url: `/flowerapplet/basket/${ids.join(",")}`,
        method: "DELETE"
    });
}
