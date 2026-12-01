import { screen, type ScreenEntry } from "../../types"
import * as earlyScore from "./early-score"
import * as noDataYet from "./no-data-yet"
import * as stillLearning from "./still-learning"
import * as loading from "./loading"
import * as offline from "./offline"
import * as serverError from "./server-error"
import * as resultsReady from "./results-ready"
import * as under18 from "./under-18"
import * as reviewedByYourDoctor from "./reviewed-by-your-doctor"
import * as nothingLogged from "./12-nothing-logged"
import * as reduceMotion from "./13-reduce-motion"

export const screens: ScreenEntry[] = [
  screen("today-early-score", "1205:5955", earlyScore),
  screen("today-no-data-yet", "1205:6102", noDataYet),
  screen("today-still-learning", "1205:6299", stillLearning),
  screen("today-loading", "1205:6494", loading),
  screen("today-offline", "1205:6606", offline),
  screen("today-server-error", "1207:6714", serverError),
  screen("today-results-ready", "1207:6799", resultsReady),
  screen("today-under-18", "1207:6911", under18),
  screen("today-reviewed-by-your-doctor", "1207:7006", reviewedByYourDoctor),
  screen("today-12-nothing-logged", "1207:7132", nothingLogged),
  screen("today-13-reduce-motion", "1207:7226", reduceMotion),
]
