import { fetchOrderDetail } from "../../../api/order";
import { submitPayment } from "../../../api/transaction";
import { ROUTES } from "../../../constants/routes";
import type { EntityId } from "../../../types/domain";
import { buildPaymentSubmitPayload } from "../../../utils/adapters";
import { formatRequestError } from "../../../utils/request";
import { showError, showSuccess } from "../../../utils/toast";

Page({
  data: {
    orderId: "" as EntityId,
    orderNumber: "",
    responseText: "订单已创建，尚未提交支付参数。"
  },
  async onLoad(query: Record<string, string>) {
    const orderId = String(query.orderId || "");
    this.setData({ orderId });
    if (!orderId) {
      this.setData({ responseText: "缺少 orderId，无法提交支付。" });
      return;
    }
    try {
      const detail = await fetchOrderDetail(orderId);
      this.setData({
        orderNumber: detail.orderNumber || detail.orderNo || "",
        responseText: "订单详情已加载，可以继续请求支付参数。"
      });
    } catch (error) {
      this.setData({
        responseText: `订单详情加载失败：${formatRequestError(error)}`
      });
    }
  },
  async submitPay() {
    try {
      if (!this.data.orderId) {
        showError("当前缺少 orderId，无法提交支付");
        return;
      }
      const result = await submitPayment(buildPaymentSubmitPayload(this.data.orderId));
      this.setData({
        responseText: JSON.stringify(result, null, 2)
      });
      showSuccess("已获取支付参数");
    } catch (error) {
      const message = formatRequestError(error);
      this.setData({
        responseText: `支付参数获取失败：${message}`
      });
      showError("支付参数获取失败，请查看页面错误详情");
    }
  },
  openPayResult() {
    wx.navigateTo({ url: `${ROUTES.payResult}?orderId=${encodeURIComponent(String(this.data.orderId))}` });
  }
});
