import { desktopScreen, type ScreenEntry } from "../../types"
import * as whiteFirstRunChoices from "./white-first-run-choices"
import * as whiteFirstRunWearable from "./white-first-run-wearable"
import * as quickLogNotificationDraw from "./quick-log-notification-draw"
import * as quickLogNotificationOffline from "./quick-log-notification-offline"
import * as predictWhitePermissionsWhatPredictReads from "./predict-white-permissions-what-predict-reads"
import * as predictWhiteHomeLearningNights1To14 from "./predict-white-home-learning-nights-1-to-14"
import * as whiteFirstRunWhatPredictReads from "./white-first-run-what-predict-reads"
import * as whiteFirstRunSync from "./white-first-run-sync"
import * as wearableGlucoseGlucoseOverview from "./wearable-glucose-glucose-overview"
import * as wearableGlucoseGeneralGlucose from "./wearable-glucose-general-glucose"
import * as quickLogQuickLogToday from "./quick-log-quick-log-today"
import * as quickLogFloatingButton from "./quick-log-floating-button"
import * as predictWhiteHomeWearableReady from "./predict-white-home-wearable-ready"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-white-first-run-choices", "903:17381", whiteFirstRunChoices),
  desktopScreen("reference-desktop-white-first-run-wearable", "903:17438", whiteFirstRunWearable),
  desktopScreen("reference-desktop-quick-log-notification-draw", "903:15286", quickLogNotificationDraw),
  desktopScreen("reference-desktop-quick-log-notification-offline", "903:15332", quickLogNotificationOffline),
  desktopScreen("reference-desktop-predict-white-permissions-what-predict-reads", "903:16395", predictWhitePermissionsWhatPredictReads),
  desktopScreen("reference-desktop-predict-white-home-learning-nights-1-to-14", "903:16459", predictWhiteHomeLearningNights1To14),
  desktopScreen("reference-desktop-white-first-run-what-predict-reads", "903:17500", whiteFirstRunWhatPredictReads),
  desktopScreen("reference-desktop-white-first-run-sync", "903:17563", whiteFirstRunSync),
  desktopScreen("reference-desktop-wearable-glucose-glucose-overview", "903:20333", wearableGlucoseGlucoseOverview),
  desktopScreen("reference-desktop-wearable-glucose-general-glucose", "903:20404", wearableGlucoseGeneralGlucose),
  desktopScreen("reference-desktop-quick-log-quick-log-today", "903:15378", quickLogQuickLogToday),
  desktopScreen("reference-desktop-quick-log-floating-button", "903:15451", quickLogFloatingButton),
  desktopScreen("reference-desktop-predict-white-home-wearable-ready", "903:16527", predictWhiteHomeWearableReady),
]
