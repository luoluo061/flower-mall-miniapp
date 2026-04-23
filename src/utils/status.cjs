function formatCurrency(value) {
  return `¥${Number(value || 0).toFixed(2)}`;
}

function mapOrderStatus(status) {
  const dictionary = {
    "0": "待付款",
    "1": "已支付",
    "2": "已取消",
    "3": "已退款",
    "4": "退款拒绝",
    "5": "待发货",
    "6": "待收货",
    "7": "待评价",
    "8": "已完成",
    "9": "失败",
    CREATED: "待付款",
    PAID: "已支付",
    REFUNDING: "退款中",
    REFUNDED: "已退款",
    CLOSED: "已关闭"
  };

  return dictionary[status || ""] || "处理中";
}

module.exports = {
  formatCurrency,
  mapOrderStatus
};
