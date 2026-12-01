import type { Registry } from "shadcn/schema"

export const items: Registry["items"] = [
  {
    name: "chart-nights-demo",
    description: "Nights chart over 30 nights with a solid usual band",
    type: "registry:block",
    files: [{ path: "health/chart-nights/chart-nights-demo.tsx", type: "registry:block" }],
  },
  {
    name: "chart-nights-range",
    description: "Nights chart with the 7, 30 and 90 range control",
    type: "registry:block",
    files: [{ path: "health/chart-nights/chart-nights-range.tsx", type: "registry:block" }],
  },
  {
    name: "chart-nights-bracket",
    description: "Nights chart while the usual is new and settling",
    type: "registry:block",
    files: [{ path: "health/chart-nights/chart-nights-bracket.tsx", type: "registry:block" }],
  },
  {
    name: "chart-nights-device-changed",
    description: "Nights chart after a new watch",
    type: "registry:block",
    files: [{ path: "health/chart-nights/chart-nights-device-changed.tsx", type: "registry:block" }],
  },
  {
    name: "chart-nights-gaps",
    description: "Nights chart with missed and unsynced nights",
    type: "registry:block",
    files: [{ path: "health/chart-nights/chart-nights-gaps.tsx", type: "registry:block" }],
  },
  {
    name: "chart-nights-outside-usual",
    description: "Nights chart with nights above the usual",
    type: "registry:block",
    files: [{ path: "health/chart-nights/chart-nights-outside-usual.tsx", type: "registry:block" }],
  },
  {
    name: "chart-dots-on-scale-demo",
    description: "Dots between scale bounds over 30 nights",
    type: "registry:block",
    files: [{ path: "health/chart-dots-on-scale/chart-dots-on-scale-demo.tsx", type: "registry:block" }],
  },
  {
    name: "chart-dots-on-scale-gaps",
    description: "Dots on scale with missed and unsynced nights",
    type: "registry:block",
    files: [{ path: "health/chart-dots-on-scale/chart-dots-on-scale-gaps.tsx", type: "registry:block" }],
  },
  {
    name: "chart-dots-on-scale-device-changed",
    description: "Dots on scale after a new watch",
    type: "registry:block",
    files: [{ path: "health/chart-dots-on-scale/chart-dots-on-scale-device-changed.tsx", type: "registry:block" }],
  },
  {
    name: "chart-dots-on-scale-off-scale",
    description: "Dots on scale with a night below the scale",
    type: "registry:block",
    files: [{ path: "health/chart-dots-on-scale/chart-dots-on-scale-off-scale.tsx", type: "registry:block" }],
  },
  {
    name: "chart-marks-demo",
    description: "Seven of 14 nights recorded",
    type: "registry:block",
    files: [{ path: "health/chart-marks/chart-marks-demo.tsx", type: "registry:block" }],
  },
  {
    name: "chart-marks-progress",
    description: "Marks at 1, 10 and 14 nights",
    type: "registry:block",
    files: [{ path: "health/chart-marks/chart-marks-progress.tsx", type: "registry:block" }],
  },
  {
    name: "chart-marks-missed-night",
    description: "Marks with a missed night",
    type: "registry:block",
    files: [{ path: "health/chart-marks/chart-marks-missed-night.tsx", type: "registry:block" }],
  },
  {
    name: "chart-five-marks-demo",
    description: "Five measures against their usual",
    type: "registry:block",
    files: [{ path: "health/chart-five-marks/chart-five-marks-demo.tsx", type: "registry:block" }],
  },
  {
    name: "chart-five-marks-not-worn",
    description: "Five marks with a part not worn or not measured",
    type: "registry:block",
    files: [{ path: "health/chart-five-marks/chart-five-marks-not-worn.tsx", type: "registry:block" }],
  },
  {
    name: "chart-five-marks-list",
    description: "Five marks as a list for the largest type",
    type: "registry:block",
    files: [{ path: "health/chart-five-marks/chart-five-marks-list.tsx", type: "registry:block" }],
  },
  {
    name: "chart-five-marks-interactive",
    description: "Five marks with tappable parts",
    type: "registry:block",
    files: [{ path: "health/chart-five-marks/chart-five-marks-interactive.tsx", type: "registry:block" }],
  },
]
