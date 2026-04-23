import { STORAGE_KEYS } from "../constants/storage";
import type { LoginSession, MemberProfile } from "../types/domain";
import { getStorage, removeStorage, setStorage } from "../utils/storage";

type AuthState = {
  session: LoginSession | null;
  profile: MemberProfile | null;
};

const authState: AuthState = {
  session: null,
  profile: null
};

function debugAuthLog(stage: string, payload: Record<string, unknown>) {
  try {
    console.info(`[auth:${stage}]`, payload);
  } catch (_error) {
    // Ignore console failures in restricted runtimes.
  }
}

function syncGlobalAuth() {
  try {
    const app = getApp<IAppOption>();
    app.globalData.auth = {
      session: authState.session,
      profile: authState.profile
    };
  } catch (_error) {
    // Ignore getApp failures before application bootstrap.
  }
}

export function hydrateAuthStore() {
  authState.session = getStorage<LoginSession>(STORAGE_KEYS.session);
  authState.profile = getStorage<MemberProfile>(STORAGE_KEYS.profile);
  syncGlobalAuth();
}

export function getAuthState() {
  return authState;
}

export function setSession(session: LoginSession) {
  authState.session = session;
  setStorage(STORAGE_KEYS.session, session);
  syncGlobalAuth();
  debugAuthLog("token:stored", {
    storageKey: STORAGE_KEYS.session,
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

export function setProfile(profile: MemberProfile | null) {
  authState.profile = profile;
  if (profile) {
    setStorage(STORAGE_KEYS.profile, profile);
    syncGlobalAuth();
    debugAuthLog("profile:stored", {
      storageKey: STORAGE_KEYS.profile,
      userId: profile.userId ?? null,
      memberId: profile.memberId ?? null,
      phone: profile.phone ?? null,
      isAuth: profile.isAuth ?? null
    });
    return;
  }
  removeStorage(STORAGE_KEYS.profile);
  syncGlobalAuth();
}

export function clearAuth() {
  authState.session = null;
  authState.profile = null;
  removeStorage(STORAGE_KEYS.session);
  removeStorage(STORAGE_KEYS.profile);
  syncGlobalAuth();
}
