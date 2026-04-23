import { hydrateAuthStore } from "./store/auth";

App<IAppOption>({
  globalData: {
    systemInfo: null,
    auth: {
      session: null,
      profile: null
    }
  },
  onLaunch() {
    hydrateAuthStore();
    this.globalData.systemInfo = wx.getSystemInfoSync();
  }
});
