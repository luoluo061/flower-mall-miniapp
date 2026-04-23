const test = require("node:test");
const assert = require("node:assert/strict");
const { formatCurrency, mapOrderStatus } = require("../src/utils/status.cjs");

test("formatCurrency returns a fixed amount string", () => {
  assert.equal(formatCurrency(12), "¥12.00");
  assert.equal(formatCurrency("19.8"), "¥19.80");
});

test("mapOrderStatus returns a readable fallback", () => {
  assert.equal(mapOrderStatus("PAID"), "已支付");
  assert.equal(mapOrderStatus("UNKNOWN"), "处理中");
});
