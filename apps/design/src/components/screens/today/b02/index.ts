import { screen, type ScreenEntry } from "../../types"
import * as streak from "./streak"
import * as weekInReviewCard from "./week-in-review-card"
import * as oneThingDone from "./one-thing-done"
import * as reportAtTheLab from "./report-at-the-lab"
import * as dataIsADayOld from "./data-is-a-day-old"
import * as syncing from "./syncing"
import * as synced from "./synced"
import * as syncDidNotFinish from "./sync-did-not-finish"
import * as welcomeBack from "./welcome-back"
import * as weekInReview from "./week-in-review"
import * as yourUsualIsReady from "./your-usual-is-ready"

export const screens: ScreenEntry[] = [
  screen("today-streak", "1111:12299", streak),
  screen("today-week-in-review-card", "1111:12469", weekInReviewCard),
  screen("today-one-thing-done", "1111:12618", oneThingDone),
  screen("today-report-at-the-lab", "1111:12788", reportAtTheLab),
  screen("today-data-is-a-day-old", "1111:12883", dataIsADayOld),
  screen("today-syncing", "1111:12997", syncing),
  screen("today-synced", "1111:13111", synced),
  screen("today-sync-did-not-finish", "1111:13316", syncDidNotFinish),
  screen("today-welcome-back", "1111:13428", welcomeBack),
  screen("today-week-in-review", "1111:13540", weekInReview),
  screen("today-your-usual-is-ready", "1111:13878", yourUsualIsReady),
]
