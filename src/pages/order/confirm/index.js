"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const member_1 = require("../../../api/member");
const order_1 = require("../../../api/order");
const routes_1 = require("../../../constants/routes");
const auth_1 = require("../../../store/auth");
const cart_1 = require("../../../store/cart");
const order_2 = require("../../../store/order");
const adapters_1 = require("../../../utils/adapters");
const request_1 = require("../../../utils/request");
const status_1 = require("../../../utils/status");
const toast_1 = require("../../../utils/toast");
Page({
    data: {
        items: [],
        mode: "buy_now",
        remark: "",
        amountText: "¥0.00",
        addresses: [],
        deliveries: [],
        selectedAddrId: "",
        selectedDvyId: "",
        insulationNum: 1,
        addrIdText: "待加载地址",
        dvyIdText: "待加载配送方式"
    },
    async onShow() {
        const draft = (0, order_2.getOrderDraft)();
        const items = draft.items.length ? draft.items : (0, cart_1.getCartDraft)();
        const amount = items.reduce((sum, item) => {
            const price = Number(item.price || 0);
            return sum + (price > 0 ? price : 0) * Number(item.quantity || 1);
        }, 0);
        this.setData({
            items,
            mode: items.some((item) => item.basketId) ? "cart" : (draft.mode || "buy_now"),
            remark: draft.remark || "",
            amountText: (0, status_1.formatCurrency)(amount),
            selectedAddrId: draft.addrId || "",
            selectedDvyId: draft.dvyId || "",
            insulationNum: draft.insulationNum || 1
        });
        await this.loadFulfillmentOptions();
    },
    async loadFulfillmentOptions() {
        const authState = (0, auth_1.getAuthState)();
        const currentProfile = authState.profile || await (0, member_1.fetchCurrentProfile)().catch(() => null);
        if (currentProfile) {
            (0, auth_1.setProfile)(currentProfile);
        }
        let addresses = [];
        let deliveries = [];
        if (currentProfile?.userId) {
            addresses = await (0, member_1.fetchUserAddresses)(currentProfile.userId).catch(() => []);
        }
        deliveries = await (0, member_1.fetchDeliveryOptions)().catch(() => []);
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
    onRemarkInput(event) {
        this.setData({ remark: event.detail.value });
    },
    onAddressChange(event) {
        const next = this.data.addresses[Number(event.detail.value)];
        this.setData({
            selectedAddrId: next?.addrId || "",
            addrIdText: next?.displayText || "未选择地址"
        });
    },
    onDeliveryChange(event) {
        const next = this.data.deliveries[Number(event.detail.value)];
        this.setData({
            selectedDvyId: next?.dvyId || "",
            dvyIdText: next?.displayText || "未选择配送方式"
        });
    },
    onInsulationInput(event) {
        this.setData({
            insulationNum: Math.max(1, Number(event.detail.value || 1))
        });
    },
    async submitOrder() {
        try {
            const authState = (0, auth_1.getAuthState)();
            const currentProfile = authState.profile || await (0, member_1.fetchCurrentProfile)().catch(() => null);
            if (currentProfile) {
                (0, auth_1.setProfile)(currentProfile);
            }
            const nextDraft = {
                mode: this.data.mode,
                items: this.data.items,
                remark: this.data.remark,
                addrId: this.data.selectedAddrId || undefined,
                dvyId: this.data.selectedDvyId || undefined,
                insulationNum: this.data.insulationNum
            };
            (0, order_2.setOrderDraft)(nextDraft);
            const payload = (0, adapters_1.buildOrderCreatePayload)(nextDraft, currentProfile?.userId);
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
                (0, toast_1.showError)("当前缺少真实 userId，请先登录后再提交订单");
                return;
            }
            if (!payload.addrId) {
                (0, toast_1.showError)("当前缺少收货地址，请先确认 pickAddr 数据");
                return;
            }
            if (!payload.dvyId) {
                (0, toast_1.showError)("当前缺少配送方式，请先确认 delivery 数据");
                return;
            }
            if (!payload.basketIds?.length && (!payload.productItem || !payload.skuId || !payload.prodCount)) {
                (0, toast_1.showError)("当前订单缺少 productItem、skuId 或数量");
                return;
            }
            const orderId = await (0, order_1.createOrder)(payload);
            (0, order_2.setLastOrderId)(orderId);
            (0, toast_1.showSuccess)("订单已创建");
            wx.navigateTo({ url: `${routes_1.ROUTES.paySubmit}?orderId=${encodeURIComponent(String(orderId))}` });
        }
        catch (error) {
            (0, toast_1.showError)(`建单失败：${(0, request_1.formatRequestError)(error)}`);
        }
    }
});
