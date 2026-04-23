import { fetchProductsByCategory } from "../../../api/product";
import { ROUTES } from "../../../constants/routes";
import type { EntityId, ProductSummary } from "../../../types/domain";

Page({
  data: {
    categoryId: "" as EntityId,
    title: "商品列表",
    products: [] as ProductSummary[]
  },
  onLoad(query: Record<string, string>) {
    const categoryId = String(query.categoryId || "");
    const title = decodeURIComponent(query.title || "商品列表");
    wx.setNavigationBarTitle({ title });
    this.setData({ categoryId, title });
    if (categoryId) {
      this.loadProducts(categoryId);
    }
  },
  async loadProducts(categoryId: EntityId) {
    try {
      const products = await fetchProductsByCategory(categoryId);
      this.setData({ products });
    } catch (_error) {
      this.setData({ products: [] });
    }
  },
  openProduct(event: WechatMiniprogram.CustomEvent<{ id?: EntityId }>) {
    const id = event.detail.id;
    if (!id) {
      return;
    }
    wx.navigateTo({ url: `${ROUTES.productDetail}?id=${encodeURIComponent(String(id))}` });
  }
});
