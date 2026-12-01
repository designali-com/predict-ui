import { desktopScreen, type ScreenEntry } from "../../types"
import * as quickLogBarcode from "./quick-log-barcode"
import * as familyChildView from "./family-child-view"
import * as familyProxy from "./family-proxy"
import * as careAndYouDevices from "./care-and-you-devices"
import * as careAndYouNotifications from "./care-and-you-notifications"
import * as quickLogReportScan from "./quick-log-report-scan"
import * as quickLogMedicines from "./quick-log-medicines"
import * as whiteBodyBodyOverview from "./white-body-body-overview"
import * as whiteBodyBodyArea from "./white-body-body-area"
import * as familyRedFlag from "./family-red-flag"
import * as careAndYouConsent from "./care-and-you-consent"
import * as careAndYouAccessLog from "./care-and-you-access-log"
import * as quickLogMood from "./quick-log-mood"
import * as quickLogWorkout from "./quick-log-workout"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-quick-log-barcode", "903:14575", quickLogBarcode),
  desktopScreen("reference-desktop-family-child-view", "903:12969", familyChildView),
  desktopScreen("reference-desktop-family-proxy", "903:13020", familyProxy),
  desktopScreen("reference-desktop-care-and-you-devices", "903:13520", careAndYouDevices),
  desktopScreen("reference-desktop-care-and-you-notifications", "903:13582", careAndYouNotifications),
  desktopScreen("reference-desktop-quick-log-report-scan", "903:14620", quickLogReportScan),
  desktopScreen("reference-desktop-quick-log-medicines", "903:14665", quickLogMedicines),
  desktopScreen("reference-desktop-white-body-body-overview", "903:17805", whiteBodyBodyOverview),
  desktopScreen("reference-desktop-white-body-body-area", "903:17873", whiteBodyBodyArea),
  desktopScreen("reference-desktop-family-red-flag", "903:13065", familyRedFlag),
  desktopScreen("reference-desktop-care-and-you-consent", "903:13650", careAndYouConsent),
  desktopScreen("reference-desktop-care-and-you-access-log", "903:13712", careAndYouAccessLog),
  desktopScreen("reference-desktop-quick-log-mood", "903:14738", quickLogMood),
  desktopScreen("reference-desktop-quick-log-workout", "903:14795", quickLogWorkout),
]
