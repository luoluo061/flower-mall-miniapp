function buildOrderCreatePayload(draft, userId) {
  const firstItem = draft.items[0];
  const payload = {
    UserId: userId,
    addrId: draft.addrId,
    remarks: typeof draft.remark === "string" && draft.remark.trim() ? draft.remark.trim() : undefined,
    dvyId: draft.dvyId,
    insulationNum: draft.insulationNum
  };

  const basketIds = draft.items
    .map((item) => item.basketId)
    .filter((value) => typeof value === "number" && value > 0);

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

function buildPaymentSubmitPayload(orderNumber) {
  return {
    orderNumbers: orderNumber,
    payType: 1
  };
}

module.exports = {
  buildOrderCreatePayload,
  buildPaymentSubmitPayload
};
