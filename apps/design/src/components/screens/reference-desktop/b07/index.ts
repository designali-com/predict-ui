import { desktopScreen, type ScreenEntry } from "../../types"
import * as whiteBodyBodyAllClear from "./white-body-body-all-clear"
import * as careAndYouExportData from "./care-and-you-export-data"
import * as careAndYouDeleteAccount from "./care-and-you-delete-account"
import * as quickLogDrinks from "./quick-log-drinks"
import * as quickLogVitals from "./quick-log-vitals"
import * as predictWhiteWelcome from "./predict-white-welcome"
import * as predictWhitePhoneNumber from "./predict-white-phone-number"
import * as quickLogSymptom from "./quick-log-symptom"
import * as quickLogLockScreen from "./quick-log-lock-screen"
import * as wearableTemperatureTemperatureOverview from "./wearable-temperature-temperature-overview"
import * as wearableTemperatureWristTemperatureDeviation from "./wearable-temperature-wrist-temperature-deviation"
import * as predictWhiteCode from "./predict-white-code"
import * as predictWhiteIsThisYou from "./predict-white-is-this-you"
import * as whiteFirstRunWelcome from "./white-first-run-welcome"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-white-body-body-all-clear", "903:17944", whiteBodyBodyAllClear),
  desktopScreen("reference-desktop-care-and-you-export-data", "903:13774", careAndYouExportData),
  desktopScreen("reference-desktop-care-and-you-delete-account", "903:13819", careAndYouDeleteAccount),
  desktopScreen("reference-desktop-quick-log-drinks", "903:14852", quickLogDrinks),
  desktopScreen("reference-desktop-quick-log-vitals", "903:14905", quickLogVitals),
  desktopScreen("reference-desktop-predict-white-welcome", "903:15939", predictWhiteWelcome),
  desktopScreen("reference-desktop-predict-white-phone-number", "903:15984", predictWhitePhoneNumber),
  desktopScreen("reference-desktop-quick-log-symptom", "903:14962", quickLogSymptom),
  desktopScreen("reference-desktop-quick-log-lock-screen", "903:15032", quickLogLockScreen),
  desktopScreen(
    "reference-desktop-wearable-temperature-temperature-overview",
    "903:18803",
    wearableTemperatureTemperatureOverview
  ),
  desktopScreen(
    "reference-desktop-wearable-temperature-wrist-temperature-deviation",
    "903:18874",
    wearableTemperatureWristTemperatureDeviation
  ),
  desktopScreen("reference-desktop-predict-white-code", "903:16033", predictWhiteCode),
  desktopScreen("reference-desktop-predict-white-is-this-you", "903:16082", predictWhiteIsThisYou),
  desktopScreen("reference-desktop-white-first-run-welcome", "903:17188", whiteFirstRunWelcome),
]
