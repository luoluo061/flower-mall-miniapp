import { fetchCurrentProfile } from "../../../api/member";
import { createRefund } from "../../../api/order";
import { getAuthState, setProfile } from "../../../store/auth";
import type { EntityId } from "../../../types/domain";
import { buildRefundPayload } from "../../../utils/adapters";
import { showError, showSuccess } from "../../../utils/toast";

Page({
  data: {
    orderId: "" as EntityId,
    reason: ""
  },
  onLoad(query: Record<string, string>) {
    this.setData({ orderId: String(query.orderId || "") });
  },
  onReasonInput(event: WechatMiniprogram.Input) {
    this.setData({ reason: event.detail.value });
  },
  async submitRefund() {
    try {
      const authState = getAuthState();
      const currentProfile = authState.profile || await fetchCurrentProfile().catch(() => null);
      if (currentProfile) {
        setProfile(currentProfile);
      }
      await createRefund(buildRefundPayload({
        orderId: this.data.orderId,
        userId: currentProfile?.userId,
        reason: this.data.reason || "用户主动申请退款"
      }));
      showSuccess("退款申请已提交");
      wx.navigateBack();
    } catch (_error) {
      showError("退款申请失败，请确认订单和登录态是否有效");
    }
  }
});
