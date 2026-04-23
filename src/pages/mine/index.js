"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const member_1 = require("../../api/member");
const routes_1 = require("../../constants/routes");
const auth_1 = require("../../store/auth");
Page({
    data: {
        profile: null,
        isLoggedIn: false
    },
    onShow() {
        this.loadProfile();
    },
    async loadProfile() {
        try {
            const profile = await (0, member_1.fetchCurrentProfile)();
            (0, auth_1.setProfile)(profile);
            this.setData({
                profile,
                isLoggedIn: Boolean(profile?.userId || profile?.memberId || profile?.phone)
            });
        }
        catch (_error) {
            const fallbackProfile = (0, auth_1.getAuthState)().profile;
            this.setData({
                profile: fallbackProfile,
                isLoggedIn: Boolean(fallbackProfile?.userId || fallbackProfile?.memberId || fallbackProfile?.phone)
            });
        }
    },
    openLogin() {
        wx.navigateTo({ url: routes_1.ROUTES.login });
    },
    openOrders() {
        wx.navigateTo({ url: routes_1.ROUTES.orderList });
    },
    openMember() {
        wx.navigateTo({ url: routes_1.ROUTES.member });
    },
    openPoints() {
        wx.navigateTo({ url: routes_1.ROUTES.points });
    },
    openCoupon() {
        wx.navigateTo({ url: routes_1.ROUTES.coupon });
    }
});
