"use strict";
const TAB_LIST = [
    { pagePath: "/pages/home/index", text: "首页", key: "home" },
    { pagePath: "/pages/category/index", text: "分类", key: "category" },
    { pagePath: "/pages/cart/index", text: "购物车", key: "cart" },
    { pagePath: "/pages/mine/index", text: "我的", key: "mine" }
];
Component({
    data: {
        selected: 0,
        list: TAB_LIST
    },
    lifetimes: {
        attached() {
            this.syncSelected();
        }
    },
    pageLifetimes: {
        show() {
            this.syncSelected();
        }
    },
    methods: {
        syncSelected() {
            const pages = getCurrentPages();
            const current = pages[pages.length - 1];
            const route = current ? `/${current.route}` : TAB_LIST[0].pagePath;
            const selected = TAB_LIST.findIndex((item) => item.pagePath === route);
            this.setData({ selected: selected >= 0 ? selected : 0 });
        },
        switchTab(event) {
            const current = Number(event.currentTarget.dataset.index || 0);
            const target = TAB_LIST[current];
            if (!target || current === this.data.selected) {
                return;
            }
            wx.switchTab({ url: target.pagePath });
        }
    }
});
