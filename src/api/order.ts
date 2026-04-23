import type { EntityId, FulfillmentSummary, OrderCreatePayload, OrderSummary, RefundRequest } from "../types/domain";
import { fetchOrderFulfillmentPage } from "./fulfillment";
import { adaptOrderSummary } from "../utils/adapters";
import { requestData, requestPage, requestRawResponse } from "../utils/request";

export async function createOrder(payload: OrderCreatePayload) {
  const response = await requestRawResponse<{ code: number; msg?: string; data?: string }, OrderCreatePayload>({
    url: "/flowerapplet/order",
    method: "POST",
    data: payload
  });
  const result = response.data;
  if (result.code !== 200) {
    throw new Error(result.msg || "ORDER_CREATE_FAILED");
  }
  const orderId = result.data || result.msg;
  if (!orderId) {
    throw new Error("ORDER_ID_EMPTY");
  }
  return orderId;
}

export async function updateOrder(payload: Record<string, unknown>) {
  return requestData<string, Record<string, unknown>>({
    url: "/flowerapplet/order/update",
    method: "PUT",
    data: payload
  });
}

export async function fetchOrderPage(params: Record<string, unknown>) {
  const result = await requestPage<Record<string, unknown>>({
    url: "/flowerapplet/order/list",
    method: "GET",
    data: params
  });
  return {
    ...result,
    rows: result.rows.map(adaptOrderSummary)
  };
}

export async function fetchOrderDetail(orderId: EntityId) {
  const result = await requestData<Record<string, unknown>>({
    url: `/flowerapplet/order/${orderId}`,
    method: "GET"
  });
  const order = adaptOrderSummary(result);
  try {
    const fulfillmentPage = await fetchOrderFulfillmentPage({ orderId, pageNum: 1, pageSize: 1 });
    order.fulfillment = fulfillmentPage.rows[0] || null;
  } catch (_error) {
    order.fulfillment = null;
  }
  return order;
}

export async function fetchOrderFulfillment(orderId: EntityId): Promise<FulfillmentSummary | null> {
  try {
    const fulfillmentPage = await fetchOrderFulfillmentPage({ orderId, pageNum: 1, pageSize: 1 });
    return fulfillmentPage.rows[0] || null;
  } catch (_error) {
    return null;
  }
}

export async function createRefund(payload: RefundRequest) {
  return requestData<string, RefundRequest>({
    url: "/flowerapplet/orderRefund",
    method: "POST",
    data: payload
  });
}
