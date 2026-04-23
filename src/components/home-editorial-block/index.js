"use strict";
Component({
    properties: {
        block: {
            type: Object,
            value: {}
        },
        reversed: {
            type: Boolean,
            value: false
        }
    },
    methods: {
        handleCta() {
            this.triggerEvent("cta", this.properties.block);
        }
    }
});
