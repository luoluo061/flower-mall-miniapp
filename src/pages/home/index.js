"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const home_config_1 = require("./home.config");
const HOME_HEADER_HEIGHT_RPX = 130;
const HOME_STICKY_TRIGGER_ADJUST_RPX = 0;
const HOME_STICKY_HYSTERESIS_PX = 0;
const HOME_STICKY_MEASURE_RETRY_MS = 80;
Page({
    categoryStickyTriggerPx: 0,
    hasStickyTriggerMeasured: false,
    lastPinnedState: false,
    data: {
        hero: home_config_1.HOME_MOCK.hero,
        categories: home_config_1.HOME_MOCK.categories,
        activeCategoryId: home_config_1.HOME_MOCK.categories[0].id,
        isHeaderPinned: false,
        topicSections: home_config_1.HOME_MOCK.topicSections,
        bottomNav: home_config_1.HOME_MOCK.bottomNav
    },
    onReady() {
        this.measureCategoryStickyTrigger();
        setTimeout(() => this.measureCategoryStickyTrigger(), HOME_STICKY_MEASURE_RETRY_MS);
    },
    onPageScroll(event) {
        this.updateHeaderPinnedByScroll(event.scrollTop);
    },
    rpxToPx(value) {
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
            const rect = res[0];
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
    updateHeaderPinnedByScroll(scrollTop) {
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
    updateHeaderPinned(shouldPin) {
        if (shouldPin === this.lastPinnedState) {
            return;
        }
        this.lastPinnedState = shouldPin;
        this.setData({ isHeaderPinned: shouldPin });
    },
    changeCategory(event) {
        const id = event.detail.id;
        if (!id || id === this.data.activeCategoryId) {
            return;
        }
        this.setData({ activeCategoryId: id });
    },
    handleMockAction(event) {
        console.info("[home:mock:action]", event.detail || {});
    },
    handleMockProduct(event) {
        console.info("[home:mock:product]", event.detail || {});
    }
});
