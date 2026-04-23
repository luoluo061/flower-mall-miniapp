"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const points_1 = require("../../api/points");
const pending_apis_1 = require("../../constants/pending-apis");
Page({
    data: {
        summary: null,
        pending: pending_apis_1.PENDING_API_GROUPS.points
    },
    onShow() {
        this.loadPoints();
    },
    async loadPoints() {
        const summary = await (0, points_1.fetchPointsSummary)();
        this.setData({ summary });
    }
});
