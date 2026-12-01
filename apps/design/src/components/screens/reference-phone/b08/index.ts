import { screen, type ScreenEntry } from "../../types"
import * as quickLogShortcuts from "./quick-log-shortcuts"
import * as quickLogNotificationMeal from "./quick-log-notification-meal"
import * as quickLogNotificationDose from "./quick-log-notification-dose"
import * as quickLogNotificationWorkout from "./quick-log-notification-workout"
import * as predictWhiteWelcome from "./predict-white-welcome"
import * as predictWhitePhoneNumber from "./predict-white-phone-number"
import * as predictWhiteCode from "./predict-white-code"
import * as predictWhiteIsThisYou from "./predict-white-is-this-you"
import * as predictWhiteYourChoices from "./predict-white-your-choices"
import * as predictWhiteHomeReportReady from "./predict-white-home-report-ready"
import * as whiteBodyBodyOverview from "./white-body-body-overview"
import * as whiteBodyBodyArea from "./white-body-body-area"
import * as whiteBodyBodyAllClear from "./white-body-body-all-clear"

export const screens: ScreenEntry[] = [
  screen("reference-phone-quick-log-shortcuts", "903:5502", quickLogShortcuts),
  screen("reference-phone-quick-log-notification-meal", "903:5543", quickLogNotificationMeal),
  screen("reference-phone-quick-log-notification-dose", "903:5556", quickLogNotificationDose),
  screen("reference-phone-quick-log-notification-workout", "903:5569", quickLogNotificationWorkout),
  screen("reference-phone-predict-white-welcome", "903:5849", predictWhiteWelcome),
  screen("reference-phone-predict-white-phone-number", "903:5861", predictWhitePhoneNumber),
  screen("reference-phone-predict-white-code", "903:5879", predictWhiteCode),
  screen("reference-phone-predict-white-is-this-you", "903:5897", predictWhiteIsThisYou),
  screen("reference-phone-predict-white-your-choices", "903:5916", predictWhiteYourChoices),
  screen("reference-phone-predict-white-home-report-ready", "903:5949", predictWhiteHomeReportReady),
  screen("reference-phone-white-body-body-overview", "903:6724", whiteBodyBodyOverview),
  screen("reference-phone-white-body-body-area", "903:6759", whiteBodyBodyArea),
  screen("reference-phone-white-body-body-all-clear", "903:6800", whiteBodyBodyAllClear),
]
