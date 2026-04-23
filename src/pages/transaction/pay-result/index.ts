import { queryOrderResult } from "../../../api/transaction";
import { PENDING_API_GROUPS } from "../../../constants/pending-apis";
import { adaptOrderSummary } from "../../../utils/adapters";
import { formatRequestError } from "../../../utils/request";

function normalizeQueryMessage(error: unknown) {
  const message = formatRequestError(error);
  if (message.includes("Wrong HttpStatusCode[404]") && message.includes("api.mch.weixin.qq.com")) {
    return "微信支付交易尚未生成或尚未支付。请先在提交支付页请求支付参数，再刷新订单状态。";
  }
  return message;
}

Page({
  data: {
    orderId: "",
    resultText: "尚未查询",
    pending: PENDING_API_GROUPS.transaction
  },
  onLoad(query: Record<string, string>) {
    this.setData({ orderId: query.orderId || "" });
  },
  async refreshStatus() {
    try {
      const result = await queryOrderResult(this.data.orderId);
      this.setData({ resultText: JSON.stringify(adaptOrderSummary(result), null, 2) });
    } catch (error) {
      this.setData({ resultText: `支付结果查询未完成：${normalizeQueryMessage(error)}` });
    }
  }
});
