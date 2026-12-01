import { screen, type ScreenEntry } from "../../types"
import * as activityDistance from "./wearable-activity-distance"
import * as activityActiveEnergy from "./wearable-activity-active-energy"
import * as activityExerciseMinutes from "./wearable-activity-exercise-minutes"
import * as activityVo2Max from "./wearable-activity-estimated-vo2-max"
import * as sheetDeviceSwitch from "./wearable-shared-sheet-device-switch-or-gap"
import * as sheetFixIt from "./wearable-shared-sheet-fix-it"
import * as sheetHowSure from "./wearable-shared-sheet-how-sure-are-we"
import * as fallbackSuggestions from "./wearable-shared-fallback-suggestions"
import * as clinicOverview from "./wearable-clinic-analyser-clinic-analyser-overvie"
import * as clinicBodyFat from "./wearable-clinic-analyser-body-fat"
import * as clinicFatMass from "./wearable-clinic-analyser-fat-mass"
import * as clinicFatFreeMass from "./wearable-clinic-analyser-fat-free-mass"
import * as clinicSkeletalMuscle from "./wearable-clinic-analyser-skeletal-muscle"
import * as clinicTotalBodyWater from "./wearable-clinic-analyser-total-body-water"

export const screens: ScreenEntry[] = [
  screen("reference-phone-wearable-activity-distance", "903:7864", activityDistance),
  screen("reference-phone-wearable-activity-active-energy", "903:7899", activityActiveEnergy),
  screen("reference-phone-wearable-activity-exercise-minutes", "903:7934", activityExerciseMinutes),
  screen("reference-phone-wearable-activity-estimated-vo2-max", "903:7969", activityVo2Max),
  screen("reference-phone-wearable-shared-sheet-device-switch-or-gap", "903:8946", sheetDeviceSwitch),
  screen("reference-phone-wearable-shared-sheet-fix-it", "903:8969", sheetFixIt),
  screen("reference-phone-wearable-shared-sheet-how-sure-are-we", "903:8992", sheetHowSure),
  screen("reference-phone-wearable-shared-fallback-suggestions", "903:9015", fallbackSuggestions),
  screen("reference-phone-wearable-clinic-analyser-clinic-analyser-overvie", "903:8516", clinicOverview),
  screen("reference-phone-wearable-clinic-analyser-body-fat", "903:8566", clinicBodyFat),
  screen("reference-phone-wearable-clinic-analyser-fat-mass", "903:8601", clinicFatMass),
  screen("reference-phone-wearable-clinic-analyser-fat-free-mass", "903:8636", clinicFatFreeMass),
  screen("reference-phone-wearable-clinic-analyser-skeletal-muscle", "903:8671", clinicSkeletalMuscle),
  screen("reference-phone-wearable-clinic-analyser-total-body-water", "903:8706", clinicTotalBodyWater),
]
