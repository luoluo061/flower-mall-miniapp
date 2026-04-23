import { HOME_MOCK } from "./home.config";

const HOME_HEADER_HEIGHT_RPX = 130;
const HOME_STICKY_TRIGGER_ADJUST_RPX = 0;
const HOME_STICKY_HYSTERESIS_PX = 0;
const HOME_STICKY_MEASURE_RETRY_MS = 80;

Page({
  categoryStickyTriggerPx: 0,
  hasStickyTriggerMeasured: false,
  lastPinnedState: false,
  data: {
    hero: HOME_MOCK.hero,
    categories: HOME_MOCK.categories,
    activeCategoryId: HOME_MOCK.categories[0].id,
    isHeaderPinned: false,
    topicSections: HOME_MOCK.topicSections,
    bottomNav: HOME_MOCK.bottomNav
  },
  onReady() {
    this.measureCategoryStickyTrigger();
    setTimeout(() => this.measureCategoryStickyTrigger(), HOME_STICKY_MEASURE_RETRY_MS);
  },
  onPageScroll(event: WechatMiniprogram.Page.IPageScrollOption) {
    this.updateHeaderPinnedByScroll(event.scrollTop);
  },
  rpxToPx(value: number) {
    const windowInfo = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
    return (value * windowInfo.windowWidth) / 750;
  },
  getHeaderStickyTopPx() {
    const systemInfo = wx.getSystemInfoSync();
    return (systemInfo.statusBarHeight || 0) + this.rpxToPx(HOME_HEADER_HEIGHT_RPX + HOME_STICKY_TRIGGER_ADJUST_RPX);
  },
  measureCategoryStickyTrigger() {
    const query = wx.createSelectorQuery();
    query.select("#home-category-sentinel").boundingClientRect();
    query.exec((res) => {
      const rect = res[0] as WechatMiniprogram.BoundingClientRectCallbackResult | undefined;
      if (!rect) {
        return;
      }
      const trigger = rect.top - this.getHeaderStickyTopPx();
      if (trigger <= 0) {
        return;
      }
      this.categoryStickyTriggerPx = trigger;
      this.hasStickyTriggerMeasured = true;
      this.updateHeaderPinnedByScroll(0);
    });
  },
  updateHeaderPinnedByScroll(scrollTop: number) {
    if (!this.hasStickyTriggerMeasured) {
      this.updateHeaderPinned(false);
      return;
    }
    const trigger = this.categoryStickyTriggerPx;
    const shouldPin = this.lastPinnedState
      ? scrollTop >= trigger - HOME_STICKY_HYSTERESIS_PX
      : scrollTop >= trigger + HOME_STICKY_HYSTERESIS_PX;
    this.updateHeaderPinned(shouldPin);
  },
  updateHeaderPinned(shouldPin: boolean) {
    if (shouldPin === this.lastPinnedState) {
      return;
    }
    this.lastPinnedState = shouldPin;
    this.setData({ isHeaderPinned: shouldPin });
  },
  changeCategory(event: WechatMiniprogram.CustomEvent<{ id?: string }>) {
    const id = event.detail.id;
    if (!id || id === this.data.activeCategoryId) {
      return;
    }
    this.setData({ activeCategoryId: id });
  },
  handleMockAction(event: WechatMiniprogram.CustomEvent<Record<string, unknown>>) {
    console.info("[home:mock:action]", event.detail || {});
  },
  handleMockProduct(event: WechatMiniprogram.CustomEvent<{ id?: string }>) {
    console.info("[home:mock:product]", event.detail || {});
  }
});
