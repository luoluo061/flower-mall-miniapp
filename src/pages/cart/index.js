"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cart_1 = require("../../api/cart");
const member_1 = require("../../api/member");
const routes_1 = require("../../constants/routes");
const auth_1 = require("../../store/auth");
const cart_2 = require("../../store/cart");
const order_1 = require("../../store/order");
const toast_1 = require("../../utils/toast");
Page({
    data: {
        items: [],
        pendingApi: "/flowerapplet/basket/CartItem/{userId}"
    },
    onShow() {
        this.loadCart();
    },
    async loadCart() {
        const { profile } = (0, auth_1.getAuthState)();
        try {
            const currentProfile = profile || await (0, member_1.fetchCurrentProfile)();
            (0, auth_1.setProfile)(currentProfile);
            if (!currentProfile.userId) {
                this.setData({ items: (0, cart_2.getCartDraft)() });
                return;
            }
            const result = await (0, cart_1.fetchCart)(currentProfile.userId);
            try {
                console.info("[cart:page:set]", {
                    itemCount: result.items.length,
                    firstBasketId: result.items[0]?.basketId || null,
                    firstTitle: result.items[0]?.title || null
                });
            }
            catch (_error) {
                // Ignore console failures in restricted runtimes.
            }
            this.setData({
                items: result.items.length ? result.items : (0, cart_2.getCartDraft)()
            });
        }
        catch (_error) {
            this.setData({ items: (0, cart_2.getCartDraft)() });
        }
    },
    openOrderConfirm() {
        const items = this.data.items;
        if (!items.length) {
            (0, toast_1.showError)("购物车为空，无法进入确认单");
            return;
        }
        (0, order_1.setOrderDraft)({
            mode: "cart",
            items
        });
        try {
            console.info("[cart:orderDraft:set]", {
                mode: "cart",
                itemCount: items.length,
                firstBasketId: items[0]?.basketId || null,
                firstTitle: items[0]?.title || null,
                firstPrice: items[0]?.price ?? null,
                firstPriceText: items[0]?.priceText || null
            });
        }
        catch (_error) {
            // Ignore console failures in restricted runtimes.
        }
        wx.navigateTo({ url: routes_1.ROUTES.orderConfirm });
    }
});
