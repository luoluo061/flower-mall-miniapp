import { appletLogin, isMockSession, summarizeLoginFailure } from "../../api/auth";
import { fetchCurrentProfile } from "../../api/member";
import { ENV } from "../../constants/env";
import { ROUTES } from "../../constants/routes";
import { clearAuth, getAuthState, setProfile, setSession } from "../../store/auth";
import { showError, showSuccess } from "../../utils/toast";

function debugAuthLog(stage: string, payload: Record<string, unknown>) {
  try {
    console.info(`[auth:${stage}]`, payload);
  } catch (_error) {
    // Ignore console failures in restricted runtimes.
  }
}

function resolveErrorMessage(error: unknown) {
  const message = summarizeLoginFailure(error);
  if (message === "认证权限类型错误") {
    return "真实登录失败：当前 clientId 未匹配后端 sys_client 的 xcx 配置";
  }
  return `真实登录失败：${message}`;
}

Page({
  data: {
    clientId: ENV.clientId,
    xcxCode: "",
    xcxCodeUpdatedAt: 0,
    loading: false,
    baseUrl: ENV.baseUrl,
    appid: ENV.appid,
    grantType: ENV.grantType,
    lastError: "",
    hasWechatCode: false
  },
  onLoad() {
    const authState = getAuthState();
    if (isMockSession(authState.session)) {
      clearAuth();
    }
    void this.refreshWechatCode();
  },
  onClientIdInput(event: WechatMiniprogram.Input) {
    this.setData({ clientId: event.detail.value.trim() });
  },
  refreshWechatCode() {
    return new Promise<string>((resolve, reject) => {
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
          const message = (error as { errMsg?: string }).errMsg || "WX_LOGIN_FAILED";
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
  async handlePhoneNumberLogin(event: WechatMiniprogram.CustomEvent<{ code?: string; errMsg?: string }>) {
    if (this.data.loading) {
      return;
    }

    const phoneCode = event.detail?.code || "";
    if (!phoneCode) {
      const message = event.detail?.errMsg || "未获取到手机号授权 code";
      this.setData({ lastError: message });
      showError(message);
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
      clearAuth();
      const session = await appletLogin({
        clientId: this.data.clientId.trim(),
        xcxCode,
        accessToken: phoneCode
      });
      setSession(session);
      const profile = await fetchCurrentProfile();
      setProfile(profile);
      showSuccess("登录成功");
      shouldRefreshCode = false;
      wx.switchTab({ url: ROUTES.home });
    } catch (error) {
      clearAuth();
      const message = resolveErrorMessage(error);
      this.setData({ lastError: message });
      showError(message);
    } finally {
      this.setData({ loading: false });
      if (shouldRefreshCode) {
        void this.refreshWechatCode().catch(() => undefined);
      }
    }
  }
});
