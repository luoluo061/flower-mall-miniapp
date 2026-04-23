Component({
  properties: {
    topic: {
      type: Object,
      value: {}
    }
  },
  methods: {
    handleCta(event: WechatMiniprogram.CustomEvent<Record<string, unknown>>) {
      const topic = this.properties.topic as { id?: string };
      this.triggerEvent("cta", {
        topicId: topic.id,
        ...(event.detail || {})
      });
    },
    handleSelect(event: WechatMiniprogram.CustomEvent<Record<string, unknown>>) {
      const topic = this.properties.topic as { id?: string };
      this.triggerEvent("select", {
        topicId: topic.id,
        ...(event.detail || {})
      });
    }
  }
});
