"use strict";
Component({
    data: {
        heroProgressPercent: 20
    },
    properties: {
        hero: {
            type: Object,
            value: {}
        }
    },
    methods: {
        handleCta() {
            this.triggerEvent("cta");
        }
    }
});
