"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const auth_1 = require("./store/auth");
App({
    globalData: {
        systemInfo: null,
        auth: {
            session: null,
            profile: null
        }
    },
    onLaunch() {
        (0, auth_1.hydrateAuthStore)();
        this.globalData.systemInfo = wx.getSystemInfoSync();
    }
});
