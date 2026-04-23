import { fetchPointsSummary } from "../../api/points";
import { PENDING_API_GROUPS } from "../../constants/pending-apis";
import type { PointsSummary } from "../../types/domain";

Page({
  data: {
    summary: null as PointsSummary | null,
    pending: PENDING_API_GROUPS.points
  },
  onShow() {
    this.loadPoints();
  },
  async loadPoints() {
    const summary = await fetchPointsSummary();
    this.setData({ summary });
  }
});
