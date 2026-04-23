"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hydrateAuthStore = hydrateAuthStore;
exports.getAuthState = getAuthState;
exports.setSession = setSession;
exports.setProfile = setProfile;
exports.clearAuth = clearAuth;
const storage_1 = require("../constants/storage");
const storage_2 = require("../utils/storage");
const authState = {
    session: null,
    profile: null
};
function debugAuthLog(stage, payload) {
    try {
        console.info(`[auth:${stage}]`, payload);
    }
    catch (_error) {
        // Ignore console failures in restricted runtimes.
    }
}
function syncGlobalAuth() {
    try {
        const app = getApp();
        app.globalData.auth = {
            session: authState.session,
            profile: authState.profile
        };
    }
    catch (_error) {
        // Ignore getApp failures before application bootstrap.
    }
}
function hydrateAuthStore() {
    authState.session = (0, storage_2.getStorage)(storage_1.STORAGE_KEYS.session);
    authState.profile = (0, storage_2.getStorage)(storage_1.STORAGE_KEYS.profile);
    syncGlobalAuth();
}
function getAuthState() {
    return authState;
}
function setSession(session) {
    authState.session = session;
    (0, storage_2.setStorage)(storage_1.STORAGE_KEYS.session, session);
    syncGlobalAuth();
    debugAuthLog("token:stored", {
        storageKey: storage_1.STORAGE_KEYS.session,
        hasAccessToken: Boolean(session.access_token),
        hasRefreshToken: Boolean(session.refresh_token),
        tokenType: "Bearer",
        clientId: session.client_id || null,
        expireIn: session.expire_in ?? null,
        refreshExpireIn: session.refresh_expire_in ?? null,
        phone: session.phone || null,
        openid: session.openid || null,
        userId: authState.profile?.userId ?? null,
        memberId: authState.profile?.memberId ?? null
    });
}
function setProfile(profile) {
    authState.profile = profile;
    if (profile) {
        (0, storage_2.setStorage)(storage_1.STORAGE_KEYS.profile, profile);
        syncGlobalAuth();
        debugAuthLog("profile:stored", {
            storageKey: storage_1.STORAGE_KEYS.profile,
            userId: profile.userId ?? null,
            memberId: profile.memberId ?? null,
            phone: profile.phone ?? null,
            isAuth: profile.isAuth ?? null
        });
        return;
    }
    (0, storage_2.removeStorage)(storage_1.STORAGE_KEYS.profile);
    syncGlobalAuth();
}
function clearAuth() {
    authState.session = null;
    authState.profile = null;
    (0, storage_2.removeStorage)(storage_1.STORAGE_KEYS.session);
    (0, storage_2.removeStorage)(storage_1.STORAGE_KEYS.profile);
    syncGlobalAuth();
}
