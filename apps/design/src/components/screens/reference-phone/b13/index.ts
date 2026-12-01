import { screen, type ScreenEntry } from "../../types"
import * as glucosePostMeal from "./wearable-glucose-post-meal-glucose"
import * as glucoseAddReading from "./wearable-glucose-add-glucose-reading"
import * as hrvOverview from "./wearable-hrv-hrv-overview"
import * as hrvSdnn from "./wearable-hrv-sdnn"
import * as hrvOvernightRmssd from "./wearable-hrv-overnight-rmssd"
import * as hrvSpotRmssd from "./wearable-hrv-spot-rmssd"
import * as sleepOverview from "./wearable-sleep-sleep-overview"
import * as sleepTimeAsleep from "./wearable-sleep-time-asleep"
import * as sleepStages from "./wearable-sleep-sleep-stages"
import * as sleepDeep from "./wearable-sleep-deep-sleep"
import * as sleepRem from "./wearable-sleep-rem-sleep"
import * as sleepLight from "./wearable-sleep-light-sleep"
import * as bloodPressureOverview from "./wearable-blood-pressure-blood-pressure-overview"

export const screens: ScreenEntry[] = [
  screen("reference-phone-wearable-glucose-post-meal-glucose", "903:8265", glucosePostMeal),
  screen("reference-phone-wearable-glucose-add-glucose-reading", "903:8300", glucoseAddReading),
  screen("reference-phone-wearable-hrv-hrv-overview", "903:6966", hrvOverview),
  screen("reference-phone-wearable-hrv-sdnn", "903:7007", hrvSdnn),
  screen("reference-phone-wearable-hrv-overnight-rmssd", "903:7042", hrvOvernightRmssd),
  screen("reference-phone-wearable-hrv-spot-rmssd", "903:7077", hrvSpotRmssd),
  screen("reference-phone-wearable-sleep-sleep-overview", "903:7466", sleepOverview),
  screen("reference-phone-wearable-sleep-time-asleep", "903:7507", sleepTimeAsleep),
  screen("reference-phone-wearable-sleep-sleep-stages", "903:7542", sleepStages),
  screen("reference-phone-wearable-sleep-deep-sleep", "903:7576", sleepDeep),
  screen("reference-phone-wearable-sleep-rem-sleep", "903:7611", sleepRem),
  screen("reference-phone-wearable-sleep-light-sleep", "903:7646", sleepLight),
  screen("reference-phone-wearable-blood-pressure-blood-pressure-overview", "903:8008", bloodPressureOverview),
]
