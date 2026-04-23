"use strict";
Component({
    properties: {
        topic: {
            type: Object,
            value: {}
        }
    },
    methods: {
        handleCta(event) {
            const topic = this.properties.topic;
            this.triggerEvent("cta", {
                topicId: topic.id,
                ...(event.detail || {})
            });
        },
        handleSelect(event) {
            const topic = this.properties.topic;
            this.triggerEvent("select", {
                topicId: topic.id,
                ...(event.detail || {})
            });
        }
    }
});
