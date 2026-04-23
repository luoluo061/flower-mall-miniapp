"use strict";
Component({
    properties: {
        categories: {
            type: Array,
            value: []
        },
        activeId: {
            type: String,
            value: ""
        },
        pinned: {
            type: Boolean,
            value: false
        }
    },
    methods: {
        handleChange(event) {
            const { id } = event.currentTarget.dataset;
            this.triggerEvent("change", { id: String(id || "") });
        }
    }
});
