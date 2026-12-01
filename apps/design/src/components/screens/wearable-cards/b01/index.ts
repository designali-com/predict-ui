import { screen, type ScreenEntry } from "../../types"
import * as sleepNight from "./sleep-night"
import * as sleepWeek from "./sleep-week"
import * as restingHeartRate from "./resting-heart-rate"
import * as hourlyHeartRate from "./hourly-heart-rate"
import * as hrvSdnn from "./hrv-sdnn"
import * as breathingRate from "./breathing-rate"
import * as bloodOxygen from "./blood-oxygen"
import * as wristTemperature from "./wrist-temperature"
import * as steps from "./steps"
import * as todayAdopted from "./today-adopted"

export const screens: ScreenEntry[] = [
  screen("wearable-cards-sleep-night", "1038:1464", sleepNight),
  screen("wearable-cards-sleep-week", "1038:1584", sleepWeek),
  screen("wearable-cards-resting-heart-rate", "1038:1681", restingHeartRate),
  screen("wearable-cards-hourly-heart-rate", "1038:1777", hourlyHeartRate),
  screen("wearable-cards-hrv-sdnn", "1038:1894", hrvSdnn),
  screen("wearable-cards-breathing-rate", "1038:1990", breathingRate),
  screen("wearable-cards-blood-oxygen", "1038:2098", bloodOxygen),
  screen("wearable-cards-wrist-temperature", "1038:2186", wristTemperature),
  screen("wearable-cards-steps", "1038:2306", steps),
  screen("wearable-cards-today-adopted", "1039:4193", todayAdopted),
]
