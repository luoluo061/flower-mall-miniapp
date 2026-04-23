import { fetchCategories } from "../../api/product";
import { ROUTES } from "../../constants/routes";
import type { ProductCategory } from "../../types/domain";

Page({
  data: {
    categories: [] as ProductCategory[]
  },
  onShow() {
    this.loadCategories();
  },
  async loadCategories() {
    try {
      const categories = await fetchCategories();
      this.setData({ categories });
    } catch (_error) {
      this.setData({ categories: [] });
    }
  },
  openProductList(event: WechatMiniprogram.TouchEvent) {
    const { id, name } = event.currentTarget.dataset;
    wx.navigateTo({
      url: `${ROUTES.productList}?categoryId=${encodeURIComponent(String(id || ""))}&title=${encodeURIComponent(String(name || ""))}`
    });
  }
});
