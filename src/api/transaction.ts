import type { PaymentSubmitPayload, PaySubmitResult } from "../types/domain";
import { requestData } from "../utils/request";

export async function submitPayment(payload: PaymentSubmitPayload) {
  return requestData<PaySubmitResult, PaymentSubmitPayload>({
    url: "/flowerapplet/order/submitOrder",
    method: "POST",
    data: payload
  });
}

export async function queryOrderResult(orderId: string) {
  return requestData<Record<string, unknown>>({
    url: `/flowerapplet/order/queryOrder/${orderId}`,
    method: "POST"
  });
}
