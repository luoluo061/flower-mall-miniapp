import { fetchCart } from "../../api/cart";
import { fetchCurrentProfile } from "../../api/member";
import { ROUTES } from "../../constants/routes";
import { getAuthState, setProfile } from "../../store/auth";
import { getCartDraft } from "../../store/cart";
import { setOrderDraft } from "../../store/order";
import type { CartItem } from "../../types/domain";
import { showError } from "../../utils/toast";

Page({
  data: {
    items: [] as CartItem[],
    pendingApi: "/flowerapplet/basket/CartItem/{userId}"
  },
  onShow() {
    this.loadCart();
  },
  async loadCart() {
    const { profile } = getAuthState();
    try {
      const currentProfile = profile || await fetchCurrentProfile();
      setProfile(currentProfile);
      if (!currentProfile.userId) {
        this.setData({ items: getCartDraft() });
        return;
      }
      const result = await fetchCart(currentProfile.userId);
      try {
        console.info("[cart:page:set]", {
          itemCount: result.items.length,
          firstBasketId: result.items[0]?.basketId || null,
          firstTitle: result.items[0]?.title || null
        });
      } catch (_error) {
        // Ignore console failures in restricted runtimes.
      }
      this.setData({
        items: result.items.length ? result.items : getCartDraft()
      });
    } catch (_error) {
      this.setData({ items: getCartDraft() });
    }
  },
  openOrderConfirm() {
    const items = this.data.items;
    if (!items.length) {
      showError("购物车为空，无法进入确认单");
      return;
    }
    setOrderDraft({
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
    } catch (_error) {
      // Ignore console failures in restricted runtimes.
    }
    wx.navigateTo({ url: ROUTES.orderConfirm });
  }
});
