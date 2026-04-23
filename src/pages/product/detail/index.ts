import { addCartItem } from "../../../api/cart";
import { fetchCurrentProfile } from "../../../api/member";
import { fetchProductById, fetchProductDetailBySkuId, fetchSkuPage } from "../../../api/product";
import { ROUTES } from "../../../constants/routes";
import { getAuthState, setProfile } from "../../../store/auth";
import { upsertCartDraft } from "../../../store/cart";
import { setOrderDraft } from "../../../store/order";
import type { CartItem, EntityId, ProductDetail, ProductSummary, SkuItem } from "../../../types/domain";
import { formatRequestError } from "../../../utils/request";
import { formatCurrency } from "../../../utils/status";
import { showError, showSuccess } from "../../../utils/toast";

function rawPrice(product: ProductSummary | null, sku?: SkuItem | null) {
  return sku?.price ?? product?.displayPrice ?? product?.salesPrice ?? product?.price ?? 0;
}

function normalizePrice(value: unknown) {
  const price = Number(value || 0);
  return price > 0 ? price : 0;
}

function formatPrice(value: unknown) {
  const price = Number(value || 0);
  if (price === -1) {
    return "登录后可见";
  }
  if (price === -2) {
    return "认证后可见";
  }
  return formatCurrency(normalizePrice(price));
}

function buildDraftItem(product: ProductSummary, sku: SkuItem | null): CartItem {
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
    product: null as ProductSummary | null,
    skus: [] as SkuItem[],
    detail: null as ProductDetail | null,
    selectedSku: null as SkuItem | null,
    priceText: "¥0.00",
    stockText: "库存待确认"
  },
  onLoad(query: Record<string, string>) {
    const id = String(query.id || "");
    if (id) {
      void this.loadProduct(id);
    }
  },
  async loadProduct(id: EntityId) {
    try {
      const product = await fetchProductById(id);
      const skuPage = await fetchSkuPage({ productId: id, pageNum: 1, pageSize: 10 });
      const selectedSku = skuPage.rows[0] || null;
      const detail = selectedSku?.skuId ? await fetchProductDetailBySkuId(selectedSku.skuId) : null;
      this.setData({
        product,
        skus: skuPage.rows,
        selectedSku,
        detail,
        priceText: formatPrice(rawPrice(product, selectedSku)),
        stockText: `库存 ${selectedSku?.actualStocks || selectedSku?.stock || product.totalStocks || 0}`
      });
    } catch (_error) {
      this.setData({
        product: { id, productName: `商品 ${id}`, displayName: `商品 ${id}`, salesPrice: 0, displayPrice: 0 },
        skus: [],
        detail: null,
        selectedSku: null,
        priceText: formatCurrency(0),
        stockText: "库存待确认"
      });
    }
  },
  selectSku(event: WechatMiniprogram.TouchEvent) {
    const sku = event.currentTarget.dataset.sku as SkuItem;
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
      const authState = getAuthState();
      const profile = authState.profile || await fetchCurrentProfile();
      setProfile(profile);
      if (!profile.userId) {
        throw new Error("USER_ID_EMPTY");
      }
      await addCartItem({
        prodId: String(product.id),
        skuId: selectedSku?.skuId ? String(selectedSku.skuId) : undefined,
        userId: profile.userId,
        basketCount: 1,
        status: 1
      });
      showSuccess("已加入购物车");
    } catch (error) {
      upsertCartDraft(draftItem);
      showError(`后端加购失败，已暂存本地：${formatRequestError(error)}`);
    }
  },
  buyNow() {
    const { product, selectedSku } = this.data;
    if (!product) {
      return;
    }
    setOrderDraft({
      items: [buildDraftItem(product, selectedSku)],
      mode: "buy_now"
    });
    wx.navigateTo({ url: ROUTES.orderConfirm });
  }
});
