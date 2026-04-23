"use strict";
Component({
    options: {
        virtualHost: true
    },
    properties: {
        product: {
            type: Object,
            value: {}
        }
    },
    methods: {
        handleTap() {
            const product = this.properties.product;
            this.triggerEvent("select", { id: String(product.id || "") });
        }
    }
});
