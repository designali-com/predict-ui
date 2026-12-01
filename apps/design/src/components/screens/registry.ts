import type { ScreenGroup } from "./types"

import { screens as onboarding_b01 } from "./onboarding/b01"
import { screens as onboarding_b02 } from "./onboarding/b02"
import { screens as quick_log_b01 } from "./quick-log/b01"
import { screens as quick_log_b02 } from "./quick-log/b02"
import { screens as today_b01 } from "./today/b01"
import { screens as today_b02 } from "./today/b02"
import { screens as today_b03 } from "./today/b03"
import { screens as today_b04 } from "./today/b04"
import { screens as twin_b01 } from "./twin/b01"
import { screens as twin_b02 } from "./twin/b02"
import { screens as wearables_b01 } from "./wearables/b01"
import { screens as wearables_b02 } from "./wearables/b02"
import { screens as wearables_b03 } from "./wearables/b03"
import { screens as wearable_cards_b01 } from "./wearable-cards/b01"

/**
 * Every screen of Figma node 903:2 (the Predict file), in reading order:
 * the Proposed flows first, then the phone app map and the reference layouts.
 * Batches (`<flow>/bNN`) were built from Figma frame by frame.
 */
export const screenGroups: ScreenGroup[] = [
  {
    slug: "onboarding",
    title: "Onboarding",
    description: "Welcome and number, code, find your test, what Predict keeps, first day on Today.",
    screens: [...onboarding_b01, ...onboarding_b02],
  },
  {
    slug: "quick-log",
    title: "Quick log",
    description: "Today's glass log pod: opening it, each card, saved, undo and logging to a past day.",
    screens: [...quick_log_b01, ...quick_log_b02],
  },
  {
    slug: "today",
    title: "Today",
    description: "Today from top to bottom: daily brief, day cards, calendar, sync and score states.",
    screens: [...today_b01, ...today_b02, ...today_b03, ...today_b04],
  },
  {
    slug: "twin",
    title: "Twin",
    description: "Twin home, scan or pick a report, review it, the report, a marker, a retest.",
    screens: [...twin_b01, ...twin_b02],
  },
  {
    slug: "wearables",
    title: "Wearable metrics",
    description: "Connecting a device, all metrics, one metric over time, how sure we are, sources, sleep.",
    screens: [...wearables_b01, ...wearables_b02, ...wearables_b03],
  },
  {
    slug: "wearable-cards",
    title: "Wearable metric pages",
    description: "Example pages for every measure: sleep, heart, oxygen, temperature, steps, weight and more.",
    screens: [...wearable_cards_b01],
  },
]
