import { screen, type ScreenEntry } from "../../types"
import * as todayMarkButtonAtRest from "./1-today-mark-button-at-rest"
import * as podOpen from "./2-pod-open"
import * as foodCard from "./3-food-card"
import * as saved from "./4-saved"
import * as reportCard from "./report-card"
import * as moodCard from "./mood-card"
import * as exerciseCard from "./exercise-card"
import * as firstDayOnToday from "./proposed-onboarding-5-first-day-on-today"
import * as pressAndPeek from "./press-and-peek"
import * as openingLightInTheEdge from "./opening-light-in-the-edge"
import * as slideToChoose from "./slide-to-choose"
import * as more from "./more"
import * as doseCard from "./dose-card"
import * as drinkCard from "./drink-card"

export const screens: ScreenEntry[] = [
  screen("quick-log-1-today-mark-button-at-rest", "939:977", todayMarkButtonAtRest),
  screen("quick-log-2-pod-open", "939:1116", podOpen),
  screen("quick-log-3-food-card", "939:1240", foodCard),
  screen("quick-log-4-saved", "939:1771", saved),
  screen("quick-log-report-card", "939:1374", reportCard),
  screen("quick-log-mood-card", "939:1497", moodCard),
  screen("quick-log-exercise-card", "939:1623", exerciseCard),
  screen("quick-log-proposed-onboarding-5-first-day-on-today", "1270:8268", firstDayOnToday),
  screen("quick-log-press-and-peek", "1096:5991", pressAndPeek),
  screen("quick-log-opening-light-in-the-edge", "1096:6106", openingLightInTheEdge),
  screen("quick-log-slide-to-choose", "1096:6230", slideToChoose),
  screen("quick-log-more", "1096:6354", more),
  screen("quick-log-dose-card", "1096:6542", doseCard),
  screen("quick-log-drink-card", "1096:6685", drinkCard),
]
