import { desktopScreen, type ScreenEntry } from "../../types"
import * as sleepStages from "./wearable-sleep-sleep-stages"
import * as deepSleep from "./wearable-sleep-deep-sleep"
import * as fatMass from "./wearable-clinic-analyser-fat-mass"
import * as fatFreeMass from "./wearable-clinic-analyser-fat-free-mass"
import * as distance from "./wearable-activity-distance"
import * as activeEnergy from "./wearable-activity-active-energy"
import * as remSleep from "./wearable-sleep-rem-sleep"
import * as lightSleep from "./wearable-sleep-light-sleep"
import * as exerciseMinutes from "./wearable-activity-exercise-minutes"
import * as vo2Max from "./wearable-activity-estimated-vo2-max"
import * as skeletalMuscle from "./wearable-clinic-analyser-skeletal-muscle"
import * as totalBodyWater from "./wearable-clinic-analyser-total-body-water"
import * as awakeTime from "./wearable-sleep-awake-time"
import * as sleepEfficiency from "./wearable-sleep-sleep-efficiency"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-wearable-sleep-sleep-stages", "903:19290", sleepStages),
  desktopScreen("reference-desktop-wearable-sleep-deep-sleep", "903:19354", deepSleep),
  desktopScreen("reference-desktop-wearable-clinic-analyser-fat-mass", "903:21221", fatMass),
  desktopScreen("reference-desktop-wearable-clinic-analyser-fat-free-mass", "903:21286", fatFreeMass),
  desktopScreen("reference-desktop-wearable-activity-distance", "903:19882", distance),
  desktopScreen("reference-desktop-wearable-activity-active-energy", "903:19947", activeEnergy),
  desktopScreen("reference-desktop-wearable-sleep-rem-sleep", "903:19419", remSleep),
  desktopScreen("reference-desktop-wearable-sleep-light-sleep", "903:19484", lightSleep),
  desktopScreen("reference-desktop-wearable-activity-exercise-minutes", "903:20012", exerciseMinutes),
  desktopScreen("reference-desktop-wearable-activity-estimated-vo2-max", "903:20077", vo2Max),
  desktopScreen("reference-desktop-wearable-clinic-analyser-skeletal-muscle", "903:21351", skeletalMuscle),
  desktopScreen("reference-desktop-wearable-clinic-analyser-total-body-water", "903:21416", totalBodyWater),
  desktopScreen("reference-desktop-wearable-sleep-awake-time", "903:19549", awakeTime),
  desktopScreen("reference-desktop-wearable-sleep-sleep-efficiency", "903:19614", sleepEfficiency),
]
