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
      const product = this.properties.product as Record<string, unknown>;
      this.triggerEvent("select", { id: String(product.id || "") });
    }
  }
});
