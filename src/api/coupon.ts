import type { CouponSummary } from "../types/domain";

export async function fetchCoupons(): Promise<CouponSummary[]> {
  return Promise.resolve([
    {
      id: 1,
      title: "首单立减券",
      amountText: "满 199 减 20",
      statusText: "待接真实 coupon 接口"
    }
  ]);
}
