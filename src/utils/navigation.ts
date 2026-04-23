export function openPage(url: string) {
  wx.navigateTo({ url });
}

export function openTab(url: string) {
  wx.switchTab({ url });
}
