export function showError(message: string) {
  wx.showToast({
    title: message,
    icon: "none"
  });
}

export function showSuccess(message: string) {
  wx.showToast({
    title: message,
    icon: "success"
  });
}
