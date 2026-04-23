export type EntityId = string;

export interface LoginPayload {
  clientId: string;
  grantType: string;
  xcxCode: string;
  accessToken: string;
  appid: string;
  parentId: number;
  openid?: string;
}

export interface LoginSession {
  access_token: string;
  refresh_token?: string;
  client_id: string;
  expire_in: number;
  refresh_expire_in?: number;
  scope?: string;
  phone?: string;
  openid?: string;
  isAuth?: number;
}

export interface MemberProfile {
  userId?: EntityId;
  name?: string;
  nickName?: string;
  phone?: string;
  memberId?: string;
  memberLevelId?: number;
  points?: number;
  couponCount?: number;
  isAuth?: number;
}

export interface ProductCategory {
  id: EntityId;
  categoryName?: string;
  name?: string;
  image?: string;
  parentId?: EntityId;
  displayName?: string;
  children?: ProductCategory[];
}

export interface ProductSummary {
  id: EntityId;
  name?: string;
  productName?: string;
  subtitle?: string;
  cover?: string;
  image?: string;
  imageUrl?: string;
  price?: number;
  salesPrice?: number;
  marketPrice?: number;
  soldNum?: number;
  totalStocks?: number;
  displayName?: string;
  displayPrice?: number;
}

export interface ProductDetail {
  id: EntityId;
  content?: string;
  description?: string;
  richText?: string;
  remarks?: string;
  contentText?: string;
}

export interface SkuItem {
  skuId?: EntityId;
  id?: EntityId;
  skuName?: string;
  name?: string;
  price?: number;
  stock?: number;
  actualStocks?: number;
  imageUrl?: string;
  displayName?: string;
}

export interface CartItem {
  basketId?: EntityId;
  productId: EntityId;
  productItem?: EntityId;
  skuId?: EntityId;
  quantity: number;
  title: string;
  price: number;
  priceText?: string;
  imageUrl?: string;
}

export interface AddressOption {
  addrId: EntityId;
  addrName?: string;
  mobile?: string;
  addr?: string;
  province?: string;
  city?: string;
  area?: string;
  status?: number;
  displayText?: string;
}

export interface DeliveryOption {
  dvyId: EntityId;
  dvyName?: string;
  dvyType?: number;
  isCod?: number;
  dvyAddr?: string;
  displayText?: string;
}

export interface FulfillmentSummary {
  orderDevId?: EntityId;
  orderId?: EntityId;
  dvyId?: EntityId;
  dvyName?: string;
  freightAmount?: number;
  insulationNum?: number;
  packingAmount?: number;
  displayText?: string;
}

export interface OrderSummary {
  orderId?: EntityId;
  orderNo?: string;
  orderNumber?: string;
  status?: string;
  statusText?: string;
  totalAmount?: number;
  payAmount?: number;
  actualTotal?: number;
  freightAmount?: number;
  payType?: number;
  payTypeText?: string;
  isRefund?: number;
  remarks?: string;
  addrOrderId?: EntityId;
  createTime?: string;
  fulfillment?: FulfillmentSummary | null;
}

export interface OrderDraft {
  mode?: "cart" | "buy_now";
  items: CartItem[];
  remark?: string;
  addrId?: EntityId;
  dvyId?: EntityId;
  insulationNum?: number;
}

export interface RefundRequest {
  userId?: EntityId;
  orderId: EntityId;
  refundMsg: string;
  refundAmount?: number;
  refundRemark?: string;
  refundRemarkPic?: string;
}

export interface MemberCard {
  id?: number;
  levelName?: string;
  gradeName?: string;
}

export interface PointsSummary {
  balance: number;
  pendingText: string;
}

export interface CouponSummary {
  id: number;
  title: string;
  amountText: string;
  statusText: string;
}

export interface PaySubmitResult {
  appId?: string;
  timeStamp?: string;
  nonceStr?: string;
  packageValue?: string;
  paySign?: string;
  signType?: string;
}

export interface OrderCreatePayload {
  userId?: EntityId;
  basketIds?: EntityId[];
  productItem?: EntityId;
  skuId?: EntityId;
  addrId?: EntityId;
  remarks?: string;
  prodCount?: number;
  dvyId?: EntityId;
  insulationNum?: number;
}

export interface PaymentSubmitPayload {
  orderNumbers: string;
  payType: number;
}
