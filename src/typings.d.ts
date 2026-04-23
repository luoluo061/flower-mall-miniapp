interface IAppOption {
  globalData: {
    systemInfo: WechatMiniprogram.SystemInfo | null;
    auth: {
      session: import("./types/domain").LoginSession | null;
      profile: import("./types/domain").MemberProfile | null;
    };
  };
}
