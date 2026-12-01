import { desktopScreen, type ScreenEntry } from "../../types"
import * as walkingAverage from "./wearable-heart-walking-average-heart-rate"
import * as hourlyHeartRate from "./wearable-heart-hourly-heart-rate-mean-min-max"
import * as addBloodPressure from "./wearable-blood-pressure-add-blood-pressure-readi"
import * as overnightRmssd from "./wearable-hrv-overnight-rmssd"
import * as spotRmssd from "./wearable-hrv-spot-rmssd"
import * as sheetHowSure from "./wearable-shared-sheet-how-sure-are-we"
import * as fallbackSuggestions from "./wearable-shared-fallback-suggestions"
import * as sleepOverview from "./wearable-sleep-sleep-overview"
import * as timeAsleep from "./wearable-sleep-time-asleep"
import * as clinicAnalyserOverview from "./wearable-clinic-analyser-clinic-analyser-overvie"
import * as bodyFat from "./wearable-clinic-analyser-body-fat"
import * as activityOverview from "./wearable-activity-activity-overview"
import * as steps from "./wearable-activity-steps"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-wearable-heart-walking-average-heart-rate", "903:18129", walkingAverage),
  desktopScreen("reference-desktop-wearable-heart-hourly-heart-rate-mean-min-max", "903:18194", hourlyHeartRate),
  desktopScreen("reference-desktop-wearable-blood-pressure-add-blood-pressure-readi", "903:20272", addBloodPressure),
  desktopScreen("reference-desktop-wearable-hrv-overnight-rmssd", "903:18399", overnightRmssd),
  desktopScreen("reference-desktop-wearable-hrv-spot-rmssd", "903:18464", spotRmssd),
  desktopScreen("reference-desktop-wearable-shared-sheet-how-sure-are-we", "903:22026", sheetHowSure),
  desktopScreen("reference-desktop-wearable-shared-fallback-suggestions", "903:22073", fallbackSuggestions),
  desktopScreen("reference-desktop-wearable-sleep-sleep-overview", "903:19154", sleepOverview),
  desktopScreen("reference-desktop-wearable-sleep-time-asleep", "903:19225", timeAsleep),
  desktopScreen("reference-desktop-wearable-clinic-analyser-clinic-analyser-overvie", "903:21076", clinicAnalyserOverview),
  desktopScreen("reference-desktop-wearable-clinic-analyser-body-fat", "903:21156", bodyFat),
  desktopScreen("reference-desktop-wearable-activity-activity-overview", "903:19737", activityOverview),
  desktopScreen("reference-desktop-wearable-activity-steps", "903:19817", steps),
]
