import { fetchOrderDetail, fetchOrderFulfillment, fetchOrderPage } from "../../../api/order";
import { ROUTES } from "../../../constants/routes";
import type { OrderSummary } from "../../../types/domain";
import { formatCurrency } from "../../../utils/status";

Page({
  data: {
    orders: [] as OrderSummary[],
    statusText: "全部"
  },
  onShow() {
    this.loadOrders();
  },
  async loadOrders() {
    try {
      const page = await fetchOrderPage({ pageNum: 1, pageSize: 10 });
      const orders = await Promise.all(
        page.rows.map(async (item) => {
          const detail = item.orderId ? await fetchOrderDetail(item.orderId).catch(() => item) : item;
          const fulfillment = detail.orderId ? await fetchOrderFulfillment(detail.orderId) : null;
          return {
            ...detail,
            fulfillment
          };
        })
      );
      this.setData({ orders });
    } catch (_error) {
      this.setData({ orders: [] });
    }
  },
  formatAmount(amount?: number) {
    return formatCurrency(amount || 0);
  },
  openRefund(event: WechatMiniprogram.TouchEvent) {
    const { orderid } = event.currentTarget.dataset;
    wx.navigateTo({ url: `${ROUTES.orderRefund}?orderId=${orderid}` });
  },
  openPayResult(event: WechatMiniprogram.TouchEvent) {
    const { orderid } = event.currentTarget.dataset;
    wx.navigateTo({ url: `${ROUTES.payResult}?orderId=${orderid}` });
  }
});
