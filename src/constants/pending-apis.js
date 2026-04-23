"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PENDING_API_GROUPS = void 0;
exports.PENDING_API_GROUPS = {
    auth: [
        "确认可用的 miniapp clientId",
        "确认真实微信登录 accessToken 获取流程"
    ],
    points: [
        "确认 points applet-facing ledger endpoint",
        "确认 points summary endpoint"
    ],
    coupon: [
        "确认 coupon applet-facing receive/list endpoint",
        "确认 coupon consume-state endpoint"
    ],
    transaction: [
        "确认真实微信支付参数字段与前端拉起支付方式",
        "确认支付结果刷新节奏与失败态文案"
    ]
};
