"use strict";
const HOME_SHOWCASE_DEFAULT_SUB_CATEGORIES = [
    { id: "classic", name: "经典花束" },
    { id: "gift", name: "礼赠组合" }
];
Component({
    data: {
        activeSubCategory: HOME_SHOWCASE_DEFAULT_SUB_CATEGORIES[0].id,
        subCategories: HOME_SHOWCASE_DEFAULT_SUB_CATEGORIES
    },
    properties: {
        section: {
            type: Object,
            value: {},
            observer(section) {
                const subCategories = Array.isArray(section?.subCategories) && section.subCategories.length
                    ? section.subCategories
                    : HOME_SHOWCASE_DEFAULT_SUB_CATEGORIES;
                this.setData({
                    subCategories,
                    activeSubCategory: subCategories[0].id
                });
            }
        }
    },
    methods: {
        handleSubCategoryChange(event) {
            const { id } = event.currentTarget.dataset;
            this.setData({ activeSubCategory: String(id || this.data.subCategories[0].id) });
        },
        handleSelect(event) {
            this.triggerEvent("select", event.detail || {});
        }
    }
});
