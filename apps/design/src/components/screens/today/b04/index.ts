import { screen, type ScreenEntry } from "../../types"
import * as atRest from "./1-at-rest"
import * as turning from "./2-turning"
import * as dayCard from "./3-day-card"
import * as aLogOpened from "./4-a-log-opened"
import * as deletedWithUndo from "./5-deleted-with-undo"
import * as furtherBack from "./6-further-back"
import * as endOfFourWeeks from "./7-end-of-four-weeks"
import * as calendar from "./8-calendar"
import * as firstDay from "./9-first-day"
import * as beforeYourUsual from "./10-before-your-usual"
import * as noSyncThatDay from "./11-no-sync-that-day"

export const screens: ScreenEntry[] = [
  screen("today-1-at-rest", "1207:7356", atRest),
  screen("today-2-turning", "1207:7451", turning),
  screen("today-3-day-card", "1207:7633", dayCard),
  screen("today-4-a-log-opened", "1207:7808", aLogOpened),
  screen("today-5-deleted-with-undo", "1207:7900", deletedWithUndo),
  screen("today-6-further-back", "1207:8091", furtherBack),
  screen("today-7-end-of-four-weeks", "1207:8260", endOfFourWeeks),
  screen("today-8-calendar", "1207:8462", calendar),
  screen("today-9-first-day", "1207:8694", firstDay),
  screen("today-10-before-your-usual", "1207:8932", beforeYourUsual),
  screen("today-11-no-sync-that-day", "1207:9106", noSyncThatDay),
]
