import { fetchCoupons } from "../../api/coupon";
import { PENDING_API_GROUPS } from "../../constants/pending-apis";
import type { CouponSummary } from "../../types/domain";

Page({
  data: {
    coupons: [] as CouponSummary[],
    pending: PENDING_API_GROUPS.coupon
  },
  onShow() {
    this.loadCoupons();
  },
  async loadCoupons() {
    const coupons = await fetchCoupons();
    this.setData({ coupons });
  }
});
