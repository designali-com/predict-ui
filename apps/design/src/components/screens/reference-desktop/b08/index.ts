import { desktopScreen, type ScreenEntry } from "../../types"
import * as whiteFirstRunPhoneNumber from "./white-first-run-phone-number"
import * as quickLogShortcuts from "./quick-log-shortcuts"
import * as quickLogNotificationMeal from "./quick-log-notification-meal"
import * as predictWhiteYourChoices from "./predict-white-your-choices"
import * as predictWhiteHomeReportReady from "./predict-white-home-report-ready"
import * as whiteFirstRunCode from "./white-first-run-code"
import * as whiteFirstRunYou from "./white-first-run-you"
import * as wearableTemperatureSkinTemperatureDeviation from "./wearable-temperature-skin-temperature-deviation"
import * as wearableTemperatureBodyTemperature from "./wearable-temperature-body-temperature-mouth-armp"
import * as quickLogNotificationDose from "./quick-log-notification-dose"
import * as quickLogNotificationWorkout from "./quick-log-notification-workout"
import * as wearableTemperatureAddTemperatureReading from "./wearable-temperature-add-temperature-reading"
import * as predictWhiteHomeStillAtTheLab from "./predict-white-home-still-at-the-lab"
import * as predictWhiteConnectWearable from "./predict-white-connect-wearable"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-white-first-run-phone-number", "903:17233", whiteFirstRunPhoneNumber),
  desktopScreen("reference-desktop-quick-log-shortcuts", "903:15077", quickLogShortcuts),
  desktopScreen("reference-desktop-quick-log-notification-meal", "903:15148", quickLogNotificationMeal),
  desktopScreen("reference-desktop-predict-white-your-choices", "903:16132", predictWhiteYourChoices),
  desktopScreen("reference-desktop-predict-white-home-report-ready", "903:16196", predictWhiteHomeReportReady),
  desktopScreen("reference-desktop-white-first-run-code", "903:17281", whiteFirstRunCode),
  desktopScreen("reference-desktop-white-first-run-you", "903:17329", whiteFirstRunYou),
  desktopScreen(
    "reference-desktop-wearable-temperature-skin-temperature-deviation",
    "903:18939",
    wearableTemperatureSkinTemperatureDeviation
  ),
  desktopScreen(
    "reference-desktop-wearable-temperature-body-temperature-mouth-armp",
    "903:19004",
    wearableTemperatureBodyTemperature
  ),
  desktopScreen("reference-desktop-quick-log-notification-dose", "903:15194", quickLogNotificationDose),
  desktopScreen("reference-desktop-quick-log-notification-workout", "903:15240", quickLogNotificationWorkout),
  desktopScreen(
    "reference-desktop-wearable-temperature-add-temperature-reading",
    "903:19093",
    wearableTemperatureAddTemperatureReading
  ),
  desktopScreen("reference-desktop-predict-white-home-still-at-the-lab", "903:16266", predictWhiteHomeStillAtTheLab),
  desktopScreen("reference-desktop-predict-white-connect-wearable", "903:16325", predictWhiteConnectWearable),
]
