"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const product_1 = require("../../../api/product");
const routes_1 = require("../../../constants/routes");
Page({
    data: {
        categoryId: "",
        title: "商品列表",
        products: []
    },
    onLoad(query) {
        const categoryId = String(query.categoryId || "");
        const title = decodeURIComponent(query.title || "商品列表");
        wx.setNavigationBarTitle({ title });
        this.setData({ categoryId, title });
        if (categoryId) {
            this.loadProducts(categoryId);
        }
    },
    async loadProducts(categoryId) {
        try {
            const products = await (0, product_1.fetchProductsByCategory)(categoryId);
            this.setData({ products });
        }
        catch (_error) {
            this.setData({ products: [] });
        }
    },
    openProduct(event) {
        const id = event.detail.id;
        if (!id) {
            return;
        }
        wx.navigateTo({ url: `${routes_1.ROUTES.productDetail}?id=${encodeURIComponent(String(id))}` });
    }
});
