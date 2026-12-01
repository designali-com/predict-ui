import { desktopScreen, type ScreenEntry } from "../../types"
import * as twinBloodScore from "./twin-blood-score"
import * as plansNutritionToday from "./plans-nutrition-today"
import * as plansGlp1Start from "./plans-glp-1-start"
import * as startPermissions from "./start-permissions"
import * as startRecover from "./start-recover"
import * as todayStreakDays from "./today-streak-days"
import * as todayModeSuggestion from "./today-mode-suggestion"
import * as twinAllMarkers from "./twin-all-markers"
import * as twinOneMarker from "./twin-one-marker"
import * as plansGlp1Week from "./plans-glp-1-week"
import * as plansGlp1Help from "./plans-glp-1-help"
import * as startNotificationPrime from "./start-notification-prime"
import * as startConnectWearable from "./start-connect-wearable"
import * as todayModeOn from "./today-mode-on"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-twin-blood-score", "903:11333", twinBloodScore),
  desktopScreen("reference-desktop-plans-nutrition-today", "903:11927", plansNutritionToday),
  desktopScreen("reference-desktop-plans-glp-1-start", "903:11984", plansGlp1Start),
  desktopScreen("reference-desktop-start-permissions", "903:10047", startPermissions),
  desktopScreen("reference-desktop-start-recover", "903:10123", startRecover),
  desktopScreen("reference-desktop-today-streak-days", "903:10684", todayStreakDays),
  desktopScreen("reference-desktop-today-mode-suggestion", "903:10782", todayModeSuggestion),
  desktopScreen("reference-desktop-twin-all-markers", "903:11385", twinAllMarkers),
  desktopScreen("reference-desktop-twin-one-marker", "903:11474", twinOneMarker),
  desktopScreen("reference-desktop-plans-glp-1-week", "903:12041", plansGlp1Week),
  desktopScreen("reference-desktop-plans-glp-1-help", "903:12096", plansGlp1Help),
  desktopScreen("reference-desktop-start-notification-prime", "903:10176", startNotificationPrime),
  desktopScreen("reference-desktop-start-connect-wearable", "903:10221", startConnectWearable),
  desktopScreen("reference-desktop-today-mode-on", "903:10830", todayModeOn),
]
