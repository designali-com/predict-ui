import { screen, type ScreenEntry } from "../../types"
import * as quickLogNotificationDraw from "./quick-log-notification-draw"
import * as quickLogNotificationOffline from "./quick-log-notification-offline"
import * as quickLogQuickLogToday from "./quick-log-quick-log-today"
import * as quickLogFloatingButton from "./quick-log-floating-button"
import * as quickLogHoldToLog from "./quick-log-hold-to-log"
import * as quickLogParsedEntry from "./quick-log-parsed-entry"
import * as predictWhiteHomeStillAtTheLab from "./predict-white-home-still-at-the-lab"
import * as predictWhiteConnectWearable from "./predict-white-connect-wearable"
import * as predictWhitePermissions from "./predict-white-permissions-what-predict-reads"
import * as predictWhiteHomeLearning from "./predict-white-home-learning-nights-1-to-14"
import * as predictWhiteHomeWearableReady from "./predict-white-home-wearable-ready"
import * as predictWhiteHomeNotSynced from "./predict-white-home-not-synced"
import * as whiteFirstRunWelcome from "./white-first-run-welcome"
import * as whiteFirstRunPhoneNumber from "./white-first-run-phone-number"

export const screens: ScreenEntry[] = [
  screen("reference-phone-quick-log-notification-draw", "903:5582", quickLogNotificationDraw),
  screen("reference-phone-quick-log-notification-offline", "903:5595", quickLogNotificationOffline),
  screen("reference-phone-quick-log-quick-log-today", "903:5608", quickLogQuickLogToday),
  screen("reference-phone-quick-log-floating-button", "903:5647", quickLogFloatingButton),
  screen("reference-phone-quick-log-hold-to-log", "903:5659", quickLogHoldToLog),
  screen("reference-phone-quick-log-parsed-entry", "903:5671", quickLogParsedEntry),
  screen("reference-phone-predict-white-home-still-at-the-lab", "903:5985", predictWhiteHomeStillAtTheLab),
  screen("reference-phone-predict-white-connect-wearable", "903:6012", predictWhiteConnectWearable),
  screen("reference-phone-predict-white-permissions-what-predict-reads", "903:6051", predictWhitePermissions),
  screen("reference-phone-predict-white-home-learning-nights-1-to-14", "903:6084", predictWhiteHomeLearning),
  screen("reference-phone-predict-white-home-wearable-ready", "903:6119", predictWhiteHomeWearableReady),
  screen("reference-phone-predict-white-home-not-synced", "903:6154", predictWhiteHomeNotSynced),
  screen("reference-phone-white-first-run-welcome", "903:6453", whiteFirstRunWelcome),
  screen("reference-phone-white-first-run-phone-number", "903:6465", whiteFirstRunPhoneNumber),
]
