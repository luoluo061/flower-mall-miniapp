import type { EntityId, ProductCategory, ProductDetail, ProductSummary, SkuItem } from "../types/domain";
import { adaptCategory, adaptProduct, adaptProductDetail, adaptSku } from "../utils/adapters";
import { requestData, requestPage } from "../utils/request";

export async function fetchCategories() {
  const result = await requestData<Array<Record<string, unknown>>>({
    url: "/flowerapplet/category/allList",
    method: "GET",
    requiresAuth: false
  });
  return result.map(adaptCategory);
}

export async function fetchProductsByCategory(categoryId: EntityId, pageNum = 1, pageSize = 10) {
  const result = await requestData<Array<Record<string, unknown>>>({
    url: `/flowerapplet/product/queryCategory/${categoryId}/${pageNum}/${pageSize}`,
    method: "GET"
  });
  return result.map(adaptProduct);
}

export async function fetchProductPage(params: Record<string, unknown>) {
  const result = await requestPage<Record<string, unknown>>({
    url: "/flowerapplet/product/list",
    method: "GET",
    data: params
  });
  return {
    ...result,
    rows: result.rows.map(adaptProduct)
  };
}

export async function fetchProductById(id: EntityId) {
  const result = await requestData<Record<string, unknown>>({
    url: `/flowerapplet/product/${id}`,
    method: "GET"
  });
  return adaptProduct(result);
}

export async function fetchSkuPage(params: Record<string, unknown>) {
  const result = await requestPage<Record<string, unknown>>({
    url: "/flowerapplet/sku/list",
    method: "GET",
    data: params
  });
  return {
    ...result,
    rows: result.rows.map(adaptSku)
  };
}

export async function fetchProductDetailBySkuId(skuId: EntityId) {
  const result = await requestData<Record<string, unknown>>({
    url: `/flowerapplet/productDetail/getInfoBySkuId/${skuId}`,
    method: "GET"
  });
  return adaptProductDetail(result);
}
