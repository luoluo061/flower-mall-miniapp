export function getStorage<T>(key: string): T | null {
  try {
    return wx.getStorageSync(key) || null;
  } catch (_error) {
    return null;
  }
}

export function setStorage<T>(key: string, value: T) {
  wx.setStorageSync(key, value);
}

export function removeStorage(key: string) {
  wx.removeStorageSync(key);
}
