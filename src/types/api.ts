export interface ApiResult<T> {
  code: number;
  msg: string;
  data: T;
}

export interface PagedResult<T> {
  code: number;
  msg: string;
  rows: T[];
  total: number;
}

export interface RequestOptions<T = unknown> {
  url: string;
  method?: WechatMiniprogram.RequestOption["method"];
  data?: T;
  requiresAuth?: boolean;
}
