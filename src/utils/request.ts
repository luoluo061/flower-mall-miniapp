import { ENV } from "../constants/env";
import { STORAGE_KEYS } from "../constants/storage";
import type { ApiResult, PagedResult, RequestOptions } from "../types/api";
import type { LoginSession } from "../types/domain";
import { getStorage } from "./storage";

function getStoredSession() {
  return getStorage<LoginSession>(STORAGE_KEYS.session);
}

function buildHeaders(requiresAuth: boolean, session: LoginSession | null) {
  const headers: Record<string, string> = {
    "content-type": "application/json"
  };
  if (requiresAuth && session?.access_token) {
    headers.Authorization = `Bearer ${session.access_token}`;
    if (session.client_id) {
      headers.clientid = session.client_id;
    }
  }
  return headers;
}

function normalizeUrl(url: string) {
  return `${ENV.baseUrl}${url}`;
}

function summarizeData(data: unknown) {
  if (Array.isArray(data)) {
    return `array(len=${data.length})`;
  }
  if (data && typeof data === "object") {
    return JSON.stringify(data).slice(0, 200);
  }
  return String(data ?? "");
}

function debugLog(stage: string, payload: Record<string, unknown>) {
  try {
    console.info(`[api:${stage}]`, payload);
  } catch (_error) {
    // Ignore console failures in restricted runtimes.
  }
}

export function formatRequestError(error: unknown) {
  if (typeof error === "string") {
    return error;
  }
  if (error instanceof Error) {
    return error.message || "REQUEST_FAILED";
  }
  if (error && typeof error === "object" && "errMsg" in error) {
    const errMsg = (error as { errMsg?: unknown }).errMsg;
    if (typeof errMsg === "string" && errMsg.trim()) {
      return errMsg;
    }
  }
  return "REQUEST_FAILED";
}

function summarizeHeaders(headers: Record<string, string>, session: LoginSession | null) {
  return {
    contentType: headers["content-type"] || null,
    authorizationHeader: headers.Authorization ? "Bearer <token>" : null,
    hasAuthorization: Boolean(headers.Authorization),
    clientIdHeader: headers.clientid || null,
    hasClientIdHeader: Boolean(headers.clientid),
    tokenPresent: Boolean(session?.access_token),
    tokenType: headers.Authorization ? "Bearer" : null,
    clientId: session?.client_id || null,
    storageKey: STORAGE_KEYS.session,
    tokenName: "Authorization"
  };
}

export function requestRawResponse<T, D = unknown>(options: RequestOptions<D>) {
  const url = normalizeUrl(options.url);
  const session = getStoredSession();
  const requiresAuth = options.requiresAuth !== false;
  const headers = buildHeaders(requiresAuth, session);
  debugLog("request", {
    url,
    method: options.method || "GET",
    data: summarizeData(options.data)
  });
  debugLog("request:headers", {
    url,
    method: options.method || "GET",
    requiresAuth,
    headers: summarizeHeaders(headers, session)
  });

  return new Promise<{ statusCode: number; data: T }>((resolve, reject) => {
    wx.request({
      url,
      method: options.method || "GET",
      data: options.data as WechatMiniprogram.IAnyObject | string | ArrayBuffer | undefined,
      timeout: 15000,
      header: headers,
      success: (response) => {
        debugLog("response", {
          url,
          statusCode: response.statusCode,
          data: summarizeData(response.data)
        });
        if (response.statusCode >= 200 && response.statusCode < 300) {
          resolve({
            statusCode: response.statusCode,
            data: response.data as T
          });
          return;
        }
        reject(new Error(`HTTP_${response.statusCode}`));
      },
      fail: (error) => {
        debugLog("fail", {
          url,
          message: (error as { errMsg?: string }).errMsg || "REQUEST_FAILED"
        });
        reject(error);
      }
    });
  });
}

export async function requestData<T, D = unknown>(options: RequestOptions<D>) {
  const response = await requestRawResponse<ApiResult<T>, D>(options);
  const result = response.data;
  if (result.code !== 200) {
    throw new Error(result.msg || "REQUEST_FAILED");
  }
  return result.data;
}

export async function requestPage<T, D = unknown>(options: RequestOptions<D>) {
  const response = await requestRawResponse<PagedResult<T>, D>(options);
  const result = response.data;
  if (result.code !== 200) {
    throw new Error(result.msg || "PAGE_REQUEST_FAILED");
  }
  return result;
}
