import type { Registry } from "shadcn/schema"

export const items: Registry["items"] = [
  {
    name: "card-sensor-day-demo",
    description: "Sensor day card, full day",
    type: "registry:block",
    files: [{ path: "health/card-sensor-day/card-sensor-day-demo.tsx", type: "registry:block" }],
  },
  {
    name: "card-sensor-day-warming-up",
    description: "Sensor day card while the sensor warms up",
    type: "registry:block",
    files: [{ path: "health/card-sensor-day/card-sensor-day-warming-up.tsx", type: "registry:block" }],
  },
  {
    name: "card-slow-trend-demo",
    description: "Slow trend card over six weeks",
    type: "registry:block",
    files: [{ path: "health/card-slow-trend/card-slow-trend-demo.tsx", type: "registry:block" }],
  },
  {
    name: "card-slow-trend-device-changed",
    description: "Slow trend card after a new scale",
    type: "registry:block",
    files: [{ path: "health/card-slow-trend/card-slow-trend-device-changed.tsx", type: "registry:block" }],
  },
  {
    name: "card-slow-trend-nothing-since-monday",
    description: "Slow trend card with nothing new",
    type: "registry:block",
    files: [{ path: "health/card-slow-trend/card-slow-trend-nothing-since-monday.tsx", type: "registry:block" }],
  },
  {
    name: "card-methods-apart-demo",
    description: "Methods apart card with three methods",
    type: "registry:block",
    files: [{ path: "health/card-methods-apart/card-methods-apart-demo.tsx", type: "registry:block" }],
  },
  {
    name: "card-methods-apart-home-scale-only",
    description: "Methods apart card with the home scale only",
    type: "registry:block",
    files: [{ path: "health/card-methods-apart/card-methods-apart-home-scale-only.tsx", type: "registry:block" }],
  },
  {
    name: "card-body-split-demo",
    description: "Body split card from a clinic analyser",
    type: "registry:block",
    files: [{ path: "health/card-body-split/card-body-split-demo.tsx", type: "registry:block" }],
  },
  {
    name: "card-body-split-custom",
    description: "Body split card with other values",
    type: "registry:block",
    files: [{ path: "health/card-body-split/card-body-split-custom.tsx", type: "registry:block" }],
  },
  {
    name: "card-spot-checks-demo",
    description: "Spot checks card by site",
    type: "registry:block",
    files: [{ path: "health/card-spot-checks/card-spot-checks-demo.tsx", type: "registry:block" }],
  },
  {
    name: "card-spot-checks-single-checks",
    description: "Spot checks card with single checks",
    type: "registry:block",
    files: [{ path: "health/card-spot-checks/card-spot-checks-single-checks.tsx", type: "registry:block" }],
  },
  {
    name: "card-month-demo",
    description: "Month card, nights on your usual",
    type: "registry:block",
    files: [{ path: "health/card-month/card-month-demo.tsx", type: "registry:block" }],
  },
  {
    name: "card-month-device-changed",
    description: "Month card after a device change",
    type: "registry:block",
    files: [{ path: "health/card-month/card-month-device-changed.tsx", type: "registry:block" }],
  },
  {
    name: "card-month-no-usual",
    description: "Month card, nights without a usual",
    type: "registry:block",
    files: [{ path: "health/card-month/card-month-no-usual.tsx", type: "registry:block" }],
  },
  {
    name: "card-month-sleep",
    description: "Month card, sleep",
    type: "registry:block",
    files: [{ path: "health/card-month/card-month-sleep.tsx", type: "registry:block" }],
  },
  {
    name: "card-month-change-from-zero",
    description: "Month card, change from zero",
    type: "registry:block",
    files: [{ path: "health/card-month/card-month-change-from-zero.tsx", type: "registry:block" }],
  },
  {
    name: "card-month-stream-by-day",
    description: "Month card, stream by day",
    type: "registry:block",
    files: [{ path: "health/card-month/card-month-stream-by-day.tsx", type: "registry:block" }],
  },
  {
    name: "card-month-day-totals",
    description: "Month card, day totals",
    type: "registry:block",
    files: [{ path: "health/card-month/card-month-day-totals.tsx", type: "registry:block" }],
  },
  {
    name: "card-month-pairs",
    description: "Month card, pairs",
    type: "registry:block",
    files: [{ path: "health/card-month/card-month-pairs.tsx", type: "registry:block" }],
  },
]
