"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const auth_1 = require("../../api/auth");
const member_1 = require("../../api/member");
const env_1 = require("../../constants/env");
const routes_1 = require("../../constants/routes");
const auth_2 = require("../../store/auth");
const toast_1 = require("../../utils/toast");
function debugAuthLog(stage, payload) {
    try {
        console.info(`[auth:${stage}]`, payload);
    }
    catch (_error) {
        // Ignore console failures in restricted runtimes.
    }
}
function resolveErrorMessage(error) {
    const message = (0, auth_1.summarizeLoginFailure)(error);
    if (message === "认证权限类型错误") {
        return "真实登录失败：当前 clientId 未匹配后端 sys_client 的 xcx 配置";
    }
    return `真实登录失败：${message}`;
}
Page({
    data: {
        clientId: env_1.ENV.clientId,
        xcxCode: "",
        xcxCodeUpdatedAt: 0,
        loading: false,
        baseUrl: env_1.ENV.baseUrl,
        appid: env_1.ENV.appid,
        grantType: env_1.ENV.grantType,
        lastError: "",
        hasWechatCode: false
    },
    onLoad() {
        const authState = (0, auth_2.getAuthState)();
        if ((0, auth_1.isMockSession)(authState.session)) {
            (0, auth_2.clearAuth)();
        }
        void this.refreshWechatCode();
    },
    onClientIdInput(event) {
        this.setData({ clientId: event.detail.value.trim() });
    },
    refreshWechatCode() {
        return new Promise((resolve, reject) => {
            wx.login({
                success: (result) => {
                    debugAuthLog("wx.login", {
                        ok: Boolean(result.code),
                        codeLength: result.code?.length || 0,
                        errMsg: result.errMsg
                    });
                    if (!result.code) {
                        const error = new Error(result.errMsg || "WX_LOGIN_CODE_EMPTY");
                        this.setData({
                            xcxCode: "",
                            hasWechatCode: false,
                            lastError: error.message
                        });
                        reject(error);
                        return;
                    }
                    this.setData({
                        xcxCode: result.code,
                        xcxCodeUpdatedAt: Date.now(),
                        hasWechatCode: true,
                        lastError: ""
                    });
                    resolve(result.code);
                },
                fail: (error) => {
                    const message = error.errMsg || "WX_LOGIN_FAILED";
                    debugAuthLog("wx.login", {
                        ok: false,
                        message
                    });
                    this.setData({
                        xcxCode: "",
                        hasWechatCode: false,
                        lastError: message
                    });
                    reject(new Error(message));
                }
            });
        });
    },
    async handlePhoneNumberLogin(event) {
        if (this.data.loading) {
            return;
        }
        const phoneCode = event.detail?.code || "";
        if (!phoneCode) {
            const message = event.detail?.errMsg || "未获取到手机号授权 code";
            this.setData({ lastError: message });
            (0, toast_1.showError)(message);
            return;
        }
        this.setData({ loading: true, lastError: "" });
        let shouldRefreshCode = true;
        try {
            const xcxCode = await this.refreshWechatCode();
            debugAuthLog("wx.login:using", {
                codeLength: xcxCode.length,
                codeAgeMs: Date.now() - this.data.xcxCodeUpdatedAt
            });
            (0, auth_2.clearAuth)();
            const session = await (0, auth_1.appletLogin)({
                clientId: this.data.clientId.trim(),
                xcxCode,
                accessToken: phoneCode
            });
            (0, auth_2.setSession)(session);
            const profile = await (0, member_1.fetchCurrentProfile)();
            (0, auth_2.setProfile)(profile);
            (0, toast_1.showSuccess)("登录成功");
            shouldRefreshCode = false;
            wx.switchTab({ url: routes_1.ROUTES.home });
        }
        catch (error) {
            (0, auth_2.clearAuth)();
            const message = resolveErrorMessage(error);
            this.setData({ lastError: message });
            (0, toast_1.showError)(message);
        }
        finally {
            this.setData({ loading: false });
            if (shouldRefreshCode) {
                void this.refreshWechatCode().catch(() => undefined);
            }
        }
    }
});
