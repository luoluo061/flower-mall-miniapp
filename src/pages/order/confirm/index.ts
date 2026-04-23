import { fetchDeliveryOptions, fetchCurrentProfile, fetchUserAddresses } from "../../../api/member";
import { createOrder } from "../../../api/order";
import { ROUTES } from "../../../constants/routes";
import { getAuthState, setProfile } from "../../../store/auth";
import { getCartDraft } from "../../../store/cart";
import { getOrderDraft, setLastOrderId, setOrderDraft } from "../../../store/order";
import type { AddressOption, CartItem, DeliveryOption, EntityId, OrderDraft } from "../../../types/domain";
import { buildOrderCreatePayload } from "../../../utils/adapters";
import { formatRequestError } from "../../../utils/request";
import { formatCurrency } from "../../../utils/status";
import { showError, showSuccess } from "../../../utils/toast";

Page({
  data: {
    items: [] as CartItem[],
    mode: "buy_now" as "buy_now" | "cart",
    remark: "",
    amountText: "¥0.00",
    addresses: [] as AddressOption[],
    deliveries: [] as DeliveryOption[],
    selectedAddrId: "" as EntityId,
    selectedDvyId: "" as EntityId,
    insulationNum: 1,
    addrIdText: "待加载地址",
    dvyIdText: "待加载配送方式"
  },
  async onShow() {
    const draft = getOrderDraft();
    const items = draft.items.length ? draft.items : getCartDraft();
    const amount = items.reduce((sum, item) => {
      const price = Number(item.price || 0);
      return sum + (price > 0 ? price : 0) * Number(item.quantity || 1);
    }, 0);
    this.setData({
      items,
      mode: items.some((item) => item.basketId) ? "cart" : (draft.mode || "buy_now"),
      remark: draft.remark || "",
      amountText: formatCurrency(amount),
      selectedAddrId: draft.addrId || "",
      selectedDvyId: draft.dvyId || "",
      insulationNum: draft.insulationNum || 1
    });
    await this.loadFulfillmentOptions();
  },
  async loadFulfillmentOptions() {
    const authState = getAuthState();
    const currentProfile = authState.profile || await fetchCurrentProfile().catch(() => null);
    if (currentProfile) {
      setProfile(currentProfile);
    }

    let addresses: AddressOption[] = [];
    let deliveries: DeliveryOption[] = [];

    if (currentProfile?.userId) {
      addresses = await fetchUserAddresses(currentProfile.userId).catch(() => []);
    }
    deliveries = await fetchDeliveryOptions().catch(() => []);

    const selectedAddress = addresses.find((item) => item.addrId === this.data.selectedAddrId) || addresses[0];
    const selectedDelivery = deliveries.find((item) => item.dvyId === this.data.selectedDvyId) || deliveries[0];

    this.setData({
      addresses,
      deliveries,
      selectedAddrId: selectedAddress?.addrId || this.data.selectedAddrId,
      selectedDvyId: selectedDelivery?.dvyId || this.data.selectedDvyId,
      addrIdText: selectedAddress?.displayText || "未加载到收货地址，请确认当前账号下存在收货地址",
      dvyIdText: selectedDelivery?.displayText || "未加载到配送方式，请确认 delivery 接口数据"
    });
  },
  onRemarkInput(event: WechatMiniprogram.Input) {
    this.setData({ remark: event.detail.value });
  },
  onAddressChange(event: WechatMiniprogram.PickerChange) {
    const next = this.data.addresses[Number(event.detail.value)];
    this.setData({
      selectedAddrId: next?.addrId || "",
      addrIdText: next?.displayText || "未选择地址"
    });
  },
  onDeliveryChange(event: WechatMiniprogram.PickerChange) {
    const next = this.data.deliveries[Number(event.detail.value)];
    this.setData({
      selectedDvyId: next?.dvyId || "",
      dvyIdText: next?.displayText || "未选择配送方式"
    });
  },
  onInsulationInput(event: WechatMiniprogram.Input) {
    this.setData({
      insulationNum: Math.max(1, Number(event.detail.value || 1))
    });
  },
  async submitOrder() {
    try {
      const authState = getAuthState();
      const currentProfile = authState.profile || await fetchCurrentProfile().catch(() => null);
      if (currentProfile) {
        setProfile(currentProfile);
      }

      const nextDraft: OrderDraft = {
        mode: this.data.mode,
        items: this.data.items,
        remark: this.data.remark,
        addrId: this.data.selectedAddrId || undefined,
        dvyId: this.data.selectedDvyId || undefined,
        insulationNum: this.data.insulationNum
      };
      setOrderDraft(nextDraft);

      const payload = buildOrderCreatePayload(nextDraft, currentProfile?.userId);
      console.log("[order:create:payload]", {
        mode: nextDraft.mode,
        userId: payload.userId,
        addrId: payload.addrId,
        dvyId: payload.dvyId,
        insulationNum: payload.insulationNum,
        basketIds: payload.basketIds,
        productItem: payload.productItem,
        skuId: payload.skuId,
        prodCount: payload.prodCount
      });
      if (!payload.userId) {
        showError("当前缺少真实 userId，请先登录后再提交订单");
        return;
      }
      if (!payload.addrId) {
        showError("当前缺少收货地址，请先确认 pickAddr 数据");
        return;
      }
      if (!payload.dvyId) {
        showError("当前缺少配送方式，请先确认 delivery 数据");
        return;
      }
      if (!payload.basketIds?.length && (!payload.productItem || !payload.skuId || !payload.prodCount)) {
        showError("当前订单缺少 productItem、skuId 或数量");
        return;
      }

      const orderId = await createOrder(payload);
      setLastOrderId(orderId);
      showSuccess("订单已创建");
      wx.navigateTo({ url: `${ROUTES.paySubmit}?orderId=${encodeURIComponent(String(orderId))}` });
    } catch (error) {
      showError(`建单失败：${formatRequestError(error)}`);
    }
  }
});
