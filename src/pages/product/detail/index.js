"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cart_1 = require("../../../api/cart");
const member_1 = require("../../../api/member");
const product_1 = require("../../../api/product");
const routes_1 = require("../../../constants/routes");
const auth_1 = require("../../../store/auth");
const cart_2 = require("../../../store/cart");
const order_1 = require("../../../store/order");
const request_1 = require("../../../utils/request");
const status_1 = require("../../../utils/status");
const toast_1 = require("../../../utils/toast");
function rawPrice(product, sku) {
    return sku?.price ?? product?.displayPrice ?? product?.salesPrice ?? product?.price ?? 0;
}
function normalizePrice(value) {
    const price = Number(value || 0);
    return price > 0 ? price : 0;
}
function formatPrice(value) {
    const price = Number(value || 0);
    if (price === -1) {
        return "登录后可见";
    }
    if (price === -2) {
        return "认证后可见";
    }
    return (0, status_1.formatCurrency)(normalizePrice(price));
}
function buildDraftItem(product, sku) {
    return {
        productId: String(product.id),
        productItem: String(product.id),
        skuId: sku?.skuId ? String(sku.skuId) : undefined,
        quantity: 1,
        title: String(product.displayName || product.name || product.productName || "商品"),
        price: normalizePrice(rawPrice(product, sku)),
        imageUrl: product.imageUrl || product.cover
    };
}
Page({
    data: {
        product: null,
        skus: [],
        detail: null,
        selectedSku: null,
        priceText: "¥0.00",
        stockText: "库存待确认"
    },
    onLoad(query) {
        const id = String(query.id || "");
        if (id) {
            void this.loadProduct(id);
        }
    },
    async loadProduct(id) {
        try {
            const product = await (0, product_1.fetchProductById)(id);
            const skuPage = await (0, product_1.fetchSkuPage)({ productId: id, pageNum: 1, pageSize: 10 });
            const selectedSku = skuPage.rows[0] || null;
            const detail = selectedSku?.skuId ? await (0, product_1.fetchProductDetailBySkuId)(selectedSku.skuId) : null;
            this.setData({
                product,
                skus: skuPage.rows,
                selectedSku,
                detail,
                priceText: formatPrice(rawPrice(product, selectedSku)),
                stockText: `库存 ${selectedSku?.actualStocks || selectedSku?.stock || product.totalStocks || 0}`
            });
        }
        catch (_error) {
            this.setData({
                product: { id, productName: `商品 ${id}`, displayName: `商品 ${id}`, salesPrice: 0, displayPrice: 0 },
                skus: [],
                detail: null,
                selectedSku: null,
                priceText: (0, status_1.formatCurrency)(0),
                stockText: "库存待确认"
            });
        }
    },
    selectSku(event) {
        const sku = event.currentTarget.dataset.sku;
        const product = this.data.product;
        this.setData({
            selectedSku: sku,
            priceText: formatPrice(rawPrice(product, sku)),
            stockText: `库存 ${sku?.actualStocks || sku?.stock || 0}`
        });
    },
    async addToCart() {
        const { product, selectedSku } = this.data;
        if (!product) {
            return;
        }
        const draftItem = buildDraftItem(product, selectedSku);
        try {
            const authState = (0, auth_1.getAuthState)();
            const profile = authState.profile || await (0, member_1.fetchCurrentProfile)();
            (0, auth_1.setProfile)(profile);
            if (!profile.userId) {
                throw new Error("USER_ID_EMPTY");
            }
            await (0, cart_1.addCartItem)({
                prodId: String(product.id),
                skuId: selectedSku?.skuId ? String(selectedSku.skuId) : undefined,
                userId: profile.userId,
                basketCount: 1,
                status: 1
            });
            (0, toast_1.showSuccess)("已加入购物车");
        }
        catch (error) {
            (0, cart_2.upsertCartDraft)(draftItem);
            (0, toast_1.showError)(`后端加购失败，已暂存本地：${(0, request_1.formatRequestError)(error)}`);
        }
    },
    buyNow() {
        const { product, selectedSku } = this.data;
        if (!product) {
            return;
        }
        (0, order_1.setOrderDraft)({
            items: [buildDraftItem(product, selectedSku)],
            mode: "buy_now"
        });
        wx.navigateTo({ url: routes_1.ROUTES.orderConfirm });
    }
});
