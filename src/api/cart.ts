import type { CartItem, EntityId } from "../types/domain";
import { adaptCartItem } from "../utils/adapters";
import { requestData } from "../utils/request";

export type CartAddPayload = {
  prodId: EntityId;
  skuId?: EntityId;
  userId: EntityId;
  basketCount: number;
  status: number;
};

export async function fetchCart(userId: EntityId) {
  const result = await requestData<{
    folwerBasketVos?: Record<string, unknown>[];
    shopCartItems?: Record<string, unknown>[];
    items?: Record<string, unknown>[];
    basketCount?: number;
    productTotalAmount?: number;
  }>({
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
  } catch (_error) {
    // Ignore console failures in restricted runtimes.
  }
  return {
    basketCount: result.basketCount,
    productTotalAmount: result.productTotalAmount,
    items: normalizedItems.map(adaptCartItem)
  };
}

export async function addCartItem(payload: CartAddPayload) {
  return requestData<void, CartAddPayload>({
    url: "/flowerapplet/basket",
    method: "POST",
    data: payload
  });
}

export async function updateCartItem(payload: Record<string, unknown>) {
  return requestData<void, Record<string, unknown>>({
    url: "/flowerapplet/basket",
    method: "PUT",
    data: payload
  });
}

export async function removeCartItems(ids: number[]) {
  return requestData<void>({
    url: `/flowerapplet/basket/${ids.join(",")}`,
    method: "DELETE"
  });
}
