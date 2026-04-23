"use strict";
Component({
    properties: {
        product: {
            type: Object,
            value: {}
        }
    },
    methods: {
        handleTap() {
            this.triggerEvent("select", this.properties.product);
        }
    }
});
