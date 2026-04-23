import type { AddressOption, DeliveryOption, FulfillmentSummary } from "../types/domain";
import { adaptAddress, adaptDelivery, adaptFulfillment } from "../utils/adapters";
import { requestData, requestPage } from "../utils/request";

export async function fetchPickAddrPage(params: Record<string, unknown>) {
  const result = await requestPage<Record<string, unknown>>({
    url: "/flowerApplet/pickAddr/list",
    method: "GET",
    data: params
  });
  return {
    ...result,
    rows: result.rows.map(adaptAddress) as AddressOption[]
  };
}

export async function fetchDeliveryPage(params: Record<string, unknown>) {
  const result = await requestPage<Record<string, unknown>>({
    url: "/flowerapplet/delivery/list",
    method: "GET",
    data: params
  });
  return {
    ...result,
    rows: result.rows.map(adaptDelivery) as DeliveryOption[]
  };
}

export async function fetchOrderFulfillmentPage(params: Record<string, unknown>) {
  const result = await requestPage<Record<string, unknown>>({
    url: "/flower/orderDvy/list",
    method: "GET",
    data: params
  });
  return {
    ...result,
    rows: result.rows.map(adaptFulfillment).filter((item): item is FulfillmentSummary => Boolean(item))
  };
}
