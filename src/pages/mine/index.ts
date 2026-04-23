import { fetchCurrentProfile } from "../../api/member";
import { ROUTES } from "../../constants/routes";
import { getAuthState, setProfile } from "../../store/auth";
import type { MemberProfile } from "../../types/domain";

Page({
  data: {
    profile: null as MemberProfile | null,
    isLoggedIn: false
  },
  onShow() {
    this.loadProfile();
  },
  async loadProfile() {
    try {
      const profile = await fetchCurrentProfile();
      setProfile(profile);
      this.setData({
        profile,
        isLoggedIn: Boolean(profile?.userId || profile?.memberId || profile?.phone)
      });
    } catch (_error) {
      const fallbackProfile = getAuthState().profile;
      this.setData({
        profile: fallbackProfile,
        isLoggedIn: Boolean(fallbackProfile?.userId || fallbackProfile?.memberId || fallbackProfile?.phone)
      });
    }
  },
  openLogin() {
    wx.navigateTo({ url: ROUTES.login });
  },
  openOrders() {
    wx.navigateTo({ url: ROUTES.orderList });
  },
  openMember() {
    wx.navigateTo({ url: ROUTES.member });
  },
  openPoints() {
    wx.navigateTo({ url: ROUTES.points });
  },
  openCoupon() {
    wx.navigateTo({ url: ROUTES.coupon });
  }
});
