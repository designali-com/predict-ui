import { screen, type ScreenEntry } from "../../types"
import * as clinicAnalyserOverview from "./clinic-analyser-overview"
import * as bodyFat2 from "./body-fat-2"
import * as predictWhiteHomeWearableReady from "./predict-white-home-wearable-ready"
import * as yourScore from "./your-score"
import * as temperatureOverview from "./temperature-overview"
import * as wristTemperatureDeviation from "./wrist-temperature-deviation"
import * as fatMass from "./fat-mass"
import * as skeletalMuscle from "./skeletal-muscle"
import * as phaseAngle from "./phase-angle"
import * as coachMarkTapThePlus from "./coach-mark-tap-the-plus"
import * as mood from "./mood"
import * as logAWorkout from "./log-a-workout"
import * as logADrink from "./log-a-drink"
import * as logVitals from "./log-vitals"

export const screens: ScreenEntry[] = [
  screen("app-map-clinic-analyser-overview", "915:7574", clinicAnalyserOverview),
  screen("app-map-body-fat-2", "915:7629", bodyFat2),
  screen("app-map-predict-white-home-wearable-ready", "915:5312", predictWhiteHomeWearableReady),
  screen("app-map-your-score", "915:5391", yourScore),
  screen("app-map-temperature-overview", "915:3337", temperatureOverview),
  screen("app-map-wrist-temperature-deviation", "915:3383", wristTemperatureDeviation),
  screen("app-map-fat-mass", "915:7669", fatMass),
  screen("app-map-skeletal-muscle", "915:7749", skeletalMuscle),
  screen("app-map-phase-angle", "915:7829", phaseAngle),
  screen("app-map-coach-mark-tap-the-plus", "915:869", coachMarkTapThePlus),
  screen("app-map-mood", "915:1228", mood),
  screen("app-map-log-a-workout", "915:1259", logAWorkout),
  screen("app-map-log-a-drink", "915:1290", logADrink),
  screen("app-map-log-vitals", "915:1317", logVitals),
]
