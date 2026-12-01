import { desktopScreen, type ScreenEntry } from "../../types"
import * as startWelcome from "./start-welcome"
import * as startPhoneNumber from "./start-phone-number"
import * as todayToday from "./today-today"
import * as todayScore from "./today-score"
import * as twinTwinHome from "./twin-twin-home"
import * as twinBiologicalAge from "./twin-biological-age"
import * as plansPlansHub from "./plans-plans-hub"
import * as plansNutritionSetup from "./plans-nutrition-setup"
import * as startConsent from "./start-consent"
import * as startStart from "./start-start"
import * as todayBrief from "./today-brief"
import * as todayStreak from "./today-streak"
import * as twinOneBodySystem from "./twin-one-body-system"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-start-welcome", "903:9862", startWelcome),
  desktopScreen("reference-desktop-start-phone-number", "903:9892", startPhoneNumber),
  desktopScreen("reference-desktop-today-today", "903:10441", todayToday),
  desktopScreen("reference-desktop-today-score", "903:10509", todayScore),
  desktopScreen("reference-desktop-twin-twin-home", "903:11120", twinTwinHome),
  desktopScreen("reference-desktop-twin-biological-age", "903:11188", twinBiologicalAge),
  desktopScreen("reference-desktop-plans-plans-hub", "903:11774", plansPlansHub),
  desktopScreen("reference-desktop-plans-nutrition-setup", "903:11870", plansNutritionSetup),
  desktopScreen("reference-desktop-start-consent", "903:9920", startConsent),
  desktopScreen("reference-desktop-start-start", "903:9990", startStart),
  desktopScreen("reference-desktop-today-brief", "903:10561", todayBrief),
  desktopScreen("reference-desktop-today-streak", "903:10632", todayStreak),
  desktopScreen("reference-desktop-twin-one-body-system", "903:11253", twinOneBodySystem),
]
