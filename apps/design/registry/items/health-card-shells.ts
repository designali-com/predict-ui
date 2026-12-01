import type { Registry } from "shadcn/schema"

export const items: Registry["items"] = [
  {
    name: "metric-page-card-demo",
    description: "Metric page card with a full month of nights",
    type: "registry:block",
    files: [{ path: "health/metric-page-card/metric-page-card-demo.tsx", type: "registry:block" }],
  },
  {
    name: "metric-page-card-loading",
    description: "Metric page card while it loads",
    type: "registry:block",
    files: [{ path: "health/metric-page-card/metric-page-card-loading.tsx", type: "registry:block" }],
  },
  {
    name: "metric-page-card-learning",
    description: "Metric page card while it learns your usual",
    type: "registry:block",
    files: [{ path: "health/metric-page-card/metric-page-card-learning.tsx", type: "registry:block" }],
  },
  {
    name: "metric-page-card-partial",
    description: "Metric page card with missed nights",
    type: "registry:block",
    files: [{ path: "health/metric-page-card/metric-page-card-partial.tsx", type: "registry:block" }],
  },
  {
    name: "metric-page-card-stale",
    description: "Metric page card when the device has not synced",
    type: "registry:block",
    files: [{ path: "health/metric-page-card/metric-page-card-stale.tsx", type: "registry:block" }],
  },
  {
    name: "metric-page-card-devices-disagree",
    description: "Metric page card when two devices disagree",
    type: "registry:block",
    files: [{ path: "health/metric-page-card/metric-page-card-devices-disagree.tsx", type: "registry:block" }],
  },
  {
    name: "metric-page-card-outside-usual",
    description: "Metric page card with a night above the usual",
    type: "registry:block",
    files: [{ path: "health/metric-page-card/metric-page-card-outside-usual.tsx", type: "registry:block" }],
  },
  {
    name: "metric-page-card-no-number",
    description: "Metric page cards with no number: no data, error, disconnected",
    type: "registry:block",
    files: [{ path: "health/metric-page-card/metric-page-card-no-number.tsx", type: "registry:block" }],
  },
  {
    name: "metric-page-card-stacked",
    description: "Metric page card in the stacked layout",
    type: "registry:block",
    files: [{ path: "health/metric-page-card/metric-page-card-stacked.tsx", type: "registry:block" }],
  },
  {
    name: "compact-state-card-demo",
    description: "Compact state row that has not synced",
    type: "registry:block",
    files: [{ path: "health/compact-state-card/compact-state-card-demo.tsx", type: "registry:block" }],
  },
  {
    name: "compact-state-card-rows",
    description: "Every compact state as a row",
    type: "registry:block",
    files: [{ path: "health/compact-state-card/compact-state-card-rows.tsx", type: "registry:block" }],
  },
  {
    name: "compact-state-card-tiles",
    description: "Every compact state as a tile",
    type: "registry:block",
    files: [{ path: "health/compact-state-card/compact-state-card-tiles.tsx", type: "registry:block" }],
  },
  {
    name: "notice-card-demo",
    description: "Notice when today did not load",
    type: "registry:block",
    files: [{ path: "health/notice-card/notice-card-demo.tsx", type: "registry:block" }],
  },
  {
    name: "notice-card-status",
    description: "Offline and syncing notices",
    type: "registry:block",
    files: [{ path: "health/notice-card/notice-card-status.tsx", type: "registry:block" }],
  },
  {
    name: "notice-card-kinds",
    description: "Notices with an action",
    type: "registry:block",
    files: [{ path: "health/notice-card/notice-card-kinds.tsx", type: "registry:block" }],
  },
  {
    name: "notice-card-glass",
    description: "Notice with a glass action",
    type: "registry:block",
    files: [{ path: "health/notice-card/notice-card-glass.tsx", type: "registry:block" }],
  },
]
