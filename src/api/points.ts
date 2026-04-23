import type { PointsSummary } from "../types/domain";

export async function fetchPointsSummary(): Promise<PointsSummary> {
  return Promise.resolve({
    balance: 1280,
    pendingText: "待确认 points applet-facing ledger endpoint"
  });
}
