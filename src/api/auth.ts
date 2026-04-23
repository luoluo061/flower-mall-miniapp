import { ENV } from "../constants/env";
import type { LoginPayload, LoginSession } from "../types/domain";
import { requestRawResponse } from "../utils/request";

function debugAuthLog(stage: string, payload: Record<string, unknown>) {
  try {
    console.info(`[auth:${stage}]`, payload);
  } catch (_error) {
    // Ignore console failures in restricted runtimes.
  }
}

export async function appletLogin(payload: Partial<LoginPayload>) {
  const requestPayload: LoginPayload = {
    clientId: payload.clientId || ENV.clientId,
    grantType: ENV.grantType,
    xcxCode: payload.xcxCode || "",
    accessToken: payload.accessToken || "",
    appid: payload.appid || ENV.appid,
    parentId: payload.parentId || 0,
    openid: payload.openid
  };
  const url = `${ENV.baseUrl}/auth/applet/login`;

  debugAuthLog("login:request", {
    url,
    method: "POST",
    data: {
      clientId: requestPayload.clientId,
      grantType: requestPayload.grantType,
      xcxCodeLength: requestPayload.xcxCode.length,
      accessTokenLength: requestPayload.accessToken.length,
      appid: requestPayload.appid,
      parentId: requestPayload.parentId,
      hasOpenid: Boolean(requestPayload.openid)
    }
  });

  try {
    const response = await requestRawResponse<{
      code: number;
      msg: string;
      data: LoginSession;
    }, LoginPayload>({
      url: "/auth/applet/login",
      method: "POST",
      data: requestPayload,
      requiresAuth: false
    });
    const result = response.data;
    debugAuthLog("login:response", {
      url,
      method: "POST",
      statusCode: response.statusCode,
      code: result.code,
      msg: result.msg,
      tokenExtracted: Boolean(result.data?.access_token),
      hasRefreshToken: Boolean(result.data?.refresh_token),
      tokenType: result.data?.access_token ? "Bearer" : null,
      clientId: result.data?.client_id || null,
      expireIn: result.data?.expire_in ?? null,
      refreshExpireIn: result.data?.refresh_expire_in ?? null,
      phone: result.data?.phone || null,
      openid: result.data?.openid || null,
      isAuth: result.data?.isAuth ?? null
    });
    if (result.code !== 200) {
      throw new Error(result.msg || "LOGIN_FAILED");
    }
    return result.data;
  } catch (error) {
    debugAuthLog("login:response", {
      url,
      method: "POST",
      status: "failed",
      message: error instanceof Error ? error.message : String(error)
    });
    throw error;
  }
}

export function isMockSession(session: LoginSession | null | undefined) {
  return session?.access_token === "mock-miniapp-token";
}

export function summarizeLoginFailure(error: unknown) {
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return "REAL_LOGIN_FAILED";
}
