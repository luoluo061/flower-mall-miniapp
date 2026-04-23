"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatRequestError = formatRequestError;
exports.requestRawResponse = requestRawResponse;
exports.requestData = requestData;
exports.requestPage = requestPage;
const env_1 = require("../constants/env");
const storage_1 = require("../constants/storage");
const storage_2 = require("./storage");
function getStoredSession() {
    return (0, storage_2.getStorage)(storage_1.STORAGE_KEYS.session);
}
function buildHeaders(requiresAuth, session) {
    const headers = {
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
function normalizeUrl(url) {
    return `${env_1.ENV.baseUrl}${url}`;
}
function summarizeData(data) {
    if (Array.isArray(data)) {
        return `array(len=${data.length})`;
    }
    if (data && typeof data === "object") {
        return JSON.stringify(data).slice(0, 200);
    }
    return String(data ?? "");
}
function debugLog(stage, payload) {
    try {
        console.info(`[api:${stage}]`, payload);
    }
    catch (_error) {
        // Ignore console failures in restricted runtimes.
    }
}
function formatRequestError(error) {
    if (typeof error === "string") {
        return error;
    }
    if (error instanceof Error) {
        return error.message || "REQUEST_FAILED";
    }
    if (error && typeof error === "object" && "errMsg" in error) {
        const errMsg = error.errMsg;
        if (typeof errMsg === "string" && errMsg.trim()) {
            return errMsg;
        }
    }
    return "REQUEST_FAILED";
}
function summarizeHeaders(headers, session) {
    return {
        contentType: headers["content-type"] || null,
        authorizationHeader: headers.Authorization ? "Bearer <token>" : null,
        hasAuthorization: Boolean(headers.Authorization),
        clientIdHeader: headers.clientid || null,
        hasClientIdHeader: Boolean(headers.clientid),
        tokenPresent: Boolean(session?.access_token),
        tokenType: headers.Authorization ? "Bearer" : null,
        clientId: session?.client_id || null,
        storageKey: storage_1.STORAGE_KEYS.session,
        tokenName: "Authorization"
    };
}
function requestRawResponse(options) {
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
    return new Promise((resolve, reject) => {
        wx.request({
            url,
            method: options.method || "GET",
            data: options.data,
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
                        data: response.data
                    });
                    return;
                }
                reject(new Error(`HTTP_${response.statusCode}`));
            },
            fail: (error) => {
                debugLog("fail", {
                    url,
                    message: error.errMsg || "REQUEST_FAILED"
                });
                reject(error);
            }
        });
    });
}
async function requestData(options) {
    const response = await requestRawResponse(options);
    const result = response.data;
    if (result.code !== 200) {
        throw new Error(result.msg || "REQUEST_FAILED");
    }
    return result.data;
}
async function requestPage(options) {
    const response = await requestRawResponse(options);
    const result = response.data;
    if (result.code !== 200) {
        throw new Error(result.msg || "PAGE_REQUEST_FAILED");
    }
    return result;
}
