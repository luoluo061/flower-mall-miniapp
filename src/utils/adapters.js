"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adaptCategory = adaptCategory;
exports.adaptProduct = adaptProduct;
exports.adaptSku = adaptSku;
exports.adaptProductDetail = adaptProductDetail;
exports.adaptCartItem = adaptCartItem;
exports.adaptAddress = adaptAddress;
exports.adaptDelivery = adaptDelivery;
exports.adaptFulfillment = adaptFulfillment;
exports.adaptOrderSummary = adaptOrderSummary;
exports.buildOrderCreatePayload = buildOrderCreatePayload;
exports.buildPaymentSubmitPayload = buildPaymentSubmitPayload;
exports.buildRefundPayload = buildRefundPayload;
const status_1 = require("./status");
function toId(value) {
    return String(value ?? "");
}
function toNumber(value, fallback = 0) {
    const next = Number(value);
    return Number.isFinite(next) ? next : fallback;
}
function trimText(value) {
    return typeof value === "string" ? value.trim() : "";
}
function toPriceDisplay(value) {
    const price = toNumber(value);
    if (price === -1) {
        return { price: 0, priceText: "登录后可见" };
    }
    if (price === -2) {
        return { price: 0, priceText: "认证后可见" };
    }
    return { price, priceText: `¥${price.toFixed(2)}` };
}
function firstPositiveNumber(...values) {
    for (const value of values) {
        const next = toNumber(value, Number.NaN);
        if (Number.isFinite(next) && next > 0) {
            return next;
        }
    }
    return undefined;
}
function adaptCategory(item) {
    return {
        ...item,
        id: toId(item.id),
        parentId: item.parentId == null ? undefined : toId(item.parentId),
        image: trimText(item.iconUrl) || trimText(item.image) || undefined,
        displayName: trimText(item.categoryName) || trimText(item.name) || `分类 ${item.id ?? ""}`
    };
}
function adaptProduct(item) {
    const salesPrice = toNumber(item.price ?? item.minPrice ?? item.salesPrice, 0);
    const marketPrice = toNumber(item.derlinePrice ?? item.marketPrice ?? item.oriPrice, 0);
    return {
        ...item,
        id: toId(item.id),
        productName: trimText(item.productName) || trimText(item.name) || undefined,
        cover: trimText(item.productListPictureUrlUrl) || trimText(item.cover) || trimText(item.image) || undefined,
        imageUrl: trimText(item.productListPictureUrlUrl) || trimText(item.imageUrl) || undefined,
        salesPrice,
        marketPrice,
        soldNum: toNumber(item.soldNum),
        totalStocks: toNumber(item.totalStocks),
        displayName: trimText(item.productName) || trimText(item.name) || `商品 ${item.id ?? ""}`,
        displayPrice: salesPrice
    };
}
function adaptSku(item) {
    return {
        ...item,
        skuId: item.skuId == null ? undefined : toId(item.skuId),
        id: item.id == null ? undefined : toId(item.id),
        price: toNumber(item.price ?? item.minPrice),
        stock: toNumber(item.actualStocks ?? item.stock),
        actualStocks: toNumber(item.actualStocks ?? item.stock),
        imageUrl: trimText(item.skuPicidUrl) || trimText(item.skuPictureIdUrl) || undefined,
        displayName: trimText(item.skuName) || trimText(item.name) || `SKU ${item.skuId ?? item.id ?? ""}`
    };
}
function adaptProductDetail(item) {
    if (!item) {
        return null;
    }
    const contentText = trimText(item.content) || trimText(item.description) || trimText(item.richText) || trimText(item.remarks);
    return {
        ...item,
        id: toId(item.id ?? item.detailId ?? ""),
        content: trimText(item.content) || undefined,
        description: trimText(item.description) || undefined,
        richText: trimText(item.richText) || undefined,
        remarks: trimText(item.remarks) || undefined,
        contentText: contentText || undefined
    };
}
function adaptCartItem(item) {
    const positivePrice = firstPositiveNumber(item.salesPrice, item.actualTotal, item.totalAmount, item.price, item.minPrice);
    const price = toPriceDisplay(positivePrice ?? item.price ?? item.salesPrice ?? item.actualTotal ?? item.totalAmount);
    return {
        basketId: item.basketId == null ? undefined : toId(item.basketId),
        productId: toId(item.productId ?? item.productItem ?? item.prodId ?? item.id),
        productItem: item.productItem == null ? toId(item.productId ?? item.prodId ?? item.id) : toId(item.productItem),
        skuId: item.skuId == null ? undefined : toId(item.skuId),
        quantity: toNumber(item.quantity ?? item.count ?? item.basketCount, 1),
        title: trimText(item.title) ||
            trimText(item.productName) ||
            trimText(item.prodName) ||
            trimText(item.skuName) ||
            `商品 ${item.productId ?? item.prodId ?? item.id ?? ""}`,
        price: price.price,
        priceText: price.priceText,
        imageUrl: trimText(item.productListPictureUrlUrl) ||
            trimText(item.prodPicUrl) ||
            trimText(item.pic) ||
            trimText(item.imageUrl) ||
            undefined
    };
}
function adaptAddress(item) {
    const pieces = [trimText(item.province), trimText(item.city), trimText(item.area), trimText(item.addr)].filter(Boolean);
    return {
        ...item,
        addrId: toId(item.addrId ?? item.id),
        status: toNumber(item.status),
        displayText: `${trimText(item.addrName) || "收货人"} ${trimText(item.mobile) || ""} ${pieces.join("")}`.trim()
    };
}
function adaptDelivery(item) {
    return {
        ...item,
        dvyId: toId(item.dvyId ?? item.id),
        dvyType: toNumber(item.dvyType),
        isCod: toNumber(item.isCod),
        displayText: `${trimText(item.dvyName) || "配送方式"}${trimText(item.dvyAddr) ? ` · ${trimText(item.dvyAddr)}` : ""}`
    };
}
function adaptFulfillment(item) {
    if (!item) {
        return null;
    }
    const dvyName = trimText(item.dvyName);
    const freightAmount = toNumber(item.freightAmount);
    const insulationNum = toNumber(item.insulationNum);
    return {
        ...item,
        orderDevId: item.orderDevId == null ? undefined : toId(item.orderDevId),
        orderId: item.orderId == null ? undefined : toId(item.orderId),
        dvyId: item.dvyId == null ? undefined : toId(item.dvyId),
        dvyName: dvyName || undefined,
        freightAmount,
        insulationNum,
        packingAmount: toNumber(item.packingAmount),
        displayText: `${dvyName || "待确认配送"} · 运费 ${freightAmount ? `¥${freightAmount.toFixed(2)}` : "待计算"}${insulationNum ? ` · 保温棉 ${insulationNum}` : ""}`
    };
}
function adaptOrderSummary(item) {
    const orderId = item.orderId == null ? undefined : toId(item.orderId);
    const orderNumber = trimText(item.orderNumber) || trimText(item.orderNo);
    const statusRaw = item.status == null ? "" : String(item.status);
    const payType = item.payType == null ? undefined : toNumber(item.payType);
    return {
        ...item,
        orderId,
        orderNo: orderNumber || undefined,
        orderNumber: orderNumber || undefined,
        status: statusRaw || undefined,
        statusText: (0, status_1.mapOrderStatus)(statusRaw),
        totalAmount: toNumber(item.totalAmount ?? item.total),
        payAmount: toNumber(item.payAmount ?? item.actualTotal),
        actualTotal: toNumber(item.actualTotal ?? item.payAmount ?? item.totalAmount),
        freightAmount: toNumber(item.freightAmount),
        payType,
        payTypeText: (0, status_1.mapPayType)(payType),
        isRefund: item.isRefund == null ? undefined : toNumber(item.isRefund),
        remarks: trimText(item.remarks) || undefined,
        addrOrderId: item.addrOrderId == null ? undefined : toId(item.addrOrderId),
        createTime: trimText(item.createTime) || undefined,
        fulfillment: adaptFulfillment(item.fulfillment || null)
    };
}
function buildOrderCreatePayload(draft, userId) {
    const firstItem = draft.items[0];
    const payload = {
        userId,
        addrId: draft.addrId,
        remarks: trimText(draft.remark) || undefined,
        dvyId: draft.dvyId,
        insulationNum: draft.insulationNum
    };
    const basketIds = draft.items
        .map((item) => item.basketId)
        .filter((value) => Boolean(value));
    if (draft.mode === "cart" || basketIds.length) {
        payload.basketIds = basketIds;
        return payload;
    }
    if (!firstItem) {
        return payload;
    }
    payload.productItem = firstItem.productItem || firstItem.productId;
    payload.skuId = firstItem.skuId;
    payload.prodCount = firstItem.quantity;
    return payload;
}
function buildPaymentSubmitPayload(orderId) {
    return {
        orderNumbers: orderId,
        payType: 1
    };
}
function buildRefundPayload(input) {
    return {
        userId: input.userId,
        orderId: input.orderId,
        refundMsg: input.reason,
        refundRemark: input.reason
    };
}
