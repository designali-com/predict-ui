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
import { screens as wearable_cards_b02 } from "./wearable-cards/b02"
import { screens as plans_b01 } from "./plans/b01"
import { screens as plans_b02 } from "./plans/b02"
import { screens as plans_b03 } from "./plans/b03"
import { screens as ai_b01 } from "./ai/b01"
import { screens as ai_b02 } from "./ai/b02"
import { screens as ai_b03 } from "./ai/b03"
import { screens as care_you_b01 } from "./care-you/b01"
import { screens as care_you_b02 } from "./care-you/b02"
import { screens as care_you_b03 } from "./care-you/b03"
import { screens as care_you_b04 } from "./care-you/b04"
import { screens as family_b01 } from "./family/b01"
import { screens as family_b02 } from "./family/b02"
import { screens as family_b03 } from "./family/b03"
import { screens as family_b04 } from "./family/b04"
import { screens as family_b05 } from "./family/b05"
import { screens as doctor_b01 } from "./doctor/b01"
import { screens as doctor_b02 } from "./doctor/b02"
import { screens as doctor_b03 } from "./doctor/b03"
import { screens as doctor_b04 } from "./doctor/b04"
import { screens as app_map_b01 } from "./app-map/b01"
import { screens as app_map_b02 } from "./app-map/b02"
import { screens as app_map_b03 } from "./app-map/b03"
import { screens as app_map_b04 } from "./app-map/b04"
import { screens as app_map_b05 } from "./app-map/b05"
import { screens as app_map_b06 } from "./app-map/b06"
import { screens as app_map_b07 } from "./app-map/b07"
import { screens as app_map_b08 } from "./app-map/b08"
import { screens as app_map_b09 } from "./app-map/b09"
import { screens as app_map_b10 } from "./app-map/b10"
import { screens as app_map_b11 } from "./app-map/b11"
import { screens as app_map_b12 } from "./app-map/b12"
import { screens as app_map_b13 } from "./app-map/b13"
import { screens as app_map_b14 } from "./app-map/b14"
import { screens as app_map_b15 } from "./app-map/b15"
import { screens as app_map_b16 } from "./app-map/b16"
import { screens as reference_phone_b01 } from "./reference-phone/b01"
import { screens as reference_phone_b02 } from "./reference-phone/b02"
import { screens as reference_phone_b03 } from "./reference-phone/b03"
import { screens as reference_phone_b04 } from "./reference-phone/b04"
import { screens as reference_phone_b05 } from "./reference-phone/b05"
import { screens as reference_phone_b06 } from "./reference-phone/b06"
import { screens as reference_phone_b07 } from "./reference-phone/b07"
import { screens as reference_phone_b08 } from "./reference-phone/b08"
import { screens as reference_phone_b09 } from "./reference-phone/b09"
import { screens as reference_phone_b10 } from "./reference-phone/b10"
import { screens as reference_phone_b11 } from "./reference-phone/b11"
import { screens as reference_phone_b12 } from "./reference-phone/b12"
import { screens as reference_phone_b13 } from "./reference-phone/b13"
import { screens as reference_phone_b14 } from "./reference-phone/b14"
import { screens as reference_phone_b15 } from "./reference-phone/b15"
import { screens as reference_phone_b16 } from "./reference-phone/b16"
import { screens as reference_phone_b17 } from "./reference-phone/b17"
import { screens as reference_desktop_b01 } from "./reference-desktop/b01"
import { screens as reference_desktop_b02 } from "./reference-desktop/b02"
import { screens as reference_desktop_b03 } from "./reference-desktop/b03"
import { screens as reference_desktop_b04 } from "./reference-desktop/b04"
import { screens as reference_desktop_b05 } from "./reference-desktop/b05"
import { screens as reference_desktop_b06 } from "./reference-desktop/b06"
import { screens as reference_desktop_b07 } from "./reference-desktop/b07"
import { screens as reference_desktop_b08 } from "./reference-desktop/b08"
import { screens as reference_desktop_b09 } from "./reference-desktop/b09"
import { screens as reference_desktop_b10 } from "./reference-desktop/b10"
import { screens as reference_desktop_b11 } from "./reference-desktop/b11"
import { screens as reference_desktop_b12 } from "./reference-desktop/b12"
import { screens as reference_desktop_b13 } from "./reference-desktop/b13"
import { screens as reference_desktop_b14 } from "./reference-desktop/b14"
import { screens as reference_desktop_b15 } from "./reference-desktop/b15"
import { screens as reference_desktop_b16 } from "./reference-desktop/b16"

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
    screens: [...wearable_cards_b01, ...wearable_cards_b02],
  },
  {
    slug: "plans",
    title: "Plans",
    description: "Plans home, nutrition, trials, doctor-set plans, GLP-1 support, exercise and their states.",
    screens: [...plans_b01, ...plans_b02, ...plans_b03],
  },
  {
    slug: "ai",
    title: "Ask PREDICT",
    description: "AI home, answers, sources, refusals, the doctor in the thread, voice, logging from the chat.",
    screens: [...ai_b01, ...ai_b02, ...ai_b03],
  },
  {
    slug: "care-you",
    title: "Care and You",
    description: "Care team, booking, payment, blood tests, messages, then You: devices, reminders, consent, export, deleting.",
    screens: [...care_you_b01, ...care_you_b02, ...care_you_b03, ...care_you_b04],
  },
  {
    slug: "family",
    title: "Family",
    description: "Family home, invites, what you share, alerts, hellos, a child's account, challenges.",
    screens: [...family_b01, ...family_b02, ...family_b03, ...family_b04, ...family_b05],
  },
  {
    slug: "doctor",
    title: "Doctor",
    description: "The clinician app: sign in, patients, a patient, reports, plans, prescriptions, messages.",
    screens: [...doctor_b01, ...doctor_b02, ...doctor_b03, ...doctor_b04],
  },
  {
    slug: "app-map",
    title: "Phone app map",
    description: "The phone app map: flows, actions and gaps across the whole app.",
    screens: [...app_map_b01, ...app_map_b02, ...app_map_b03, ...app_map_b04, ...app_map_b05, ...app_map_b06, ...app_map_b07, ...app_map_b08, ...app_map_b09, ...app_map_b10, ...app_map_b11, ...app_map_b12, ...app_map_b13, ...app_map_b14, ...app_map_b15, ...app_map_b16],
  },
  {
    slug: "reference-phone",
    title: "Reference: phone",
    description: "The reference phone layouts.",
    screens: [...reference_phone_b01, ...reference_phone_b02, ...reference_phone_b03, ...reference_phone_b04, ...reference_phone_b05, ...reference_phone_b06, ...reference_phone_b07, ...reference_phone_b08, ...reference_phone_b09, ...reference_phone_b10, ...reference_phone_b11, ...reference_phone_b12, ...reference_phone_b13, ...reference_phone_b14, ...reference_phone_b15, ...reference_phone_b16, ...reference_phone_b17],
  },
  {
    slug: "reference-desktop",
    title: "Reference: desktop",
    description: "The reference desktop layouts, 1920 × 1080.",
    screens: [...reference_desktop_b01, ...reference_desktop_b02, ...reference_desktop_b03, ...reference_desktop_b04, ...reference_desktop_b05, ...reference_desktop_b06, ...reference_desktop_b07, ...reference_desktop_b08, ...reference_desktop_b09, ...reference_desktop_b10, ...reference_desktop_b11, ...reference_desktop_b12, ...reference_desktop_b13, ...reference_desktop_b14, ...reference_desktop_b15, ...reference_desktop_b16],
  },
]
