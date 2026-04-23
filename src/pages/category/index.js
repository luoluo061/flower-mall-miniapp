"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const product_1 = require("../../api/product");
const routes_1 = require("../../constants/routes");
Page({
    data: {
        categories: []
    },
    onShow() {
        this.loadCategories();
    },
    async loadCategories() {
        try {
            const categories = await (0, product_1.fetchCategories)();
            this.setData({ categories });
        }
        catch (_error) {
            this.setData({ categories: [] });
        }
    },
    openProductList(event) {
        const { id, name } = event.currentTarget.dataset;
        wx.navigateTo({
            url: `${routes_1.ROUTES.productList}?categoryId=${encodeURIComponent(String(id || ""))}&title=${encodeURIComponent(String(name || ""))}`
        });
    }
});
