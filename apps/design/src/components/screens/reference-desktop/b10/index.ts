import { desktopScreen, type ScreenEntry } from "../../types"
import * as predictWhiteHomeNotSynced from "./predict-white-home-not-synced"
import * as whiteFirstRunHome from "./white-first-run-home"
import * as whiteFirstRunReport from "./white-first-run-report"
import * as quickLogHoldToLog from "./quick-log-hold-to-log"
import * as quickLogParsedEntry from "./quick-log-parsed-entry"
import * as wearableGlucoseByTiming from "./wearable-glucose-meter-cgm-or-lab-glucose-fastin"
import * as wearableGlucoseFastingGlucose from "./wearable-glucose-fasting-glucose"
import * as predictWhiteScore from "./predict-white-score"
import * as predictWhiteVariantFormLine from "./predict-white-variant-form-line"
import * as whiteFirstRunResult from "./white-first-run-result"
import * as quickLogReceipt from "./quick-log-receipt"
import * as quickLogType from "./quick-log-type"
import * as wearableGlucosePostMealGlucose from "./wearable-glucose-post-meal-glucose"
import * as wearableGlucoseAddGlucoseReading from "./wearable-glucose-add-glucose-reading"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-predict-white-home-not-synced", "903:16595", predictWhiteHomeNotSynced),
  desktopScreen("reference-desktop-white-first-run-home", "903:17615", whiteFirstRunHome),
  desktopScreen("reference-desktop-white-first-run-report", "903:17683", whiteFirstRunReport),
  desktopScreen("reference-desktop-quick-log-hold-to-log", "903:15496", quickLogHoldToLog),
  desktopScreen("reference-desktop-quick-log-parsed-entry", "903:15541", quickLogParsedEntry),
  desktopScreen(
    "reference-desktop-wearable-glucose-meter-cgm-or-lab-glucose-fastin",
    "903:20469",
    wearableGlucoseByTiming
  ),
  desktopScreen("reference-desktop-wearable-glucose-fasting-glucose", "903:20549", wearableGlucoseFastingGlucose),
  desktopScreen("reference-desktop-predict-white-score", "903:16656", predictWhiteScore),
  desktopScreen("reference-desktop-predict-white-variant-form-line", "903:16708", predictWhiteVariantFormLine),
  desktopScreen("reference-desktop-white-first-run-result", "903:17736", whiteFirstRunResult),
  desktopScreen("reference-desktop-quick-log-receipt", "903:15598", quickLogReceipt),
  desktopScreen("reference-desktop-quick-log-type", "903:15662", quickLogType),
  desktopScreen("reference-desktop-wearable-glucose-post-meal-glucose", "903:20614", wearableGlucosePostMealGlucose),
  desktopScreen("reference-desktop-wearable-glucose-add-glucose-reading", "903:20679", wearableGlucoseAddGlucoseReading),
]
