const test = require("node:test");
const assert = require("node:assert/strict");
const {
  buildOrderCreatePayload,
  buildPaymentSubmitPayload
} = require("../src/utils/adapters.cjs");

test("buildOrderCreatePayload builds cart payload when basket ids exist", () => {
  const payload = buildOrderCreatePayload({
    mode: "cart",
    items: [
      { basketId: 11, productId: 101, quantity: 2 },
      { basketId: 12, productId: 102, quantity: 1 }
    ],
    remark: "  test remark  "
  }, 88);

  assert.deepEqual(payload, {
    UserId: 88,
    addrId: undefined,
    remarks: "test remark",
    dvyId: undefined,
    insulationNum: undefined,
    basketIds: [11, 12]
  });
});

test("buildOrderCreatePayload builds buy-now payload from first item", () => {
  const payload = buildOrderCreatePayload({
    mode: "buy_now",
    items: [
      { productId: 101, productItem: 101, skuId: 501, quantity: 3 }
    ]
  }, 66);

  assert.deepEqual(payload, {
    UserId: 66,
    addrId: undefined,
    remarks: undefined,
    dvyId: undefined,
    insulationNum: undefined,
    productItem: 101,
    skuId: 501,
    prodCount: 3
  });
});

test("buildPaymentSubmitPayload maps order number to pay param", () => {
  assert.deepEqual(buildPaymentSubmitPayload("ORDER-1001"), {
    orderNumbers: "ORDER-1001",
    payType: 1
  });
});
