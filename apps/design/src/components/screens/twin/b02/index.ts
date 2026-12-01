import { screen, type ScreenEntry } from "../../types"
import * as systemHeart from "./system-heart"
import * as aPageCannotBeRead from "./a-page-cannot-be-read"
import * as whoseReportIsThis from "./whose-report-is-this"
import * as scanOrPickAFile2 from "./proposed-twin-2-scan-or-pick-a-file-2"
import * as yourReportStepAdded from "./your-report-step-added"
import * as retestCannotBeCompared from "./retest-cannot-be-compared"
import * as declinedReportDeleted from "./declined-report-deleted"
import * as twinAgeDetailClinician from "./twin-age-detail-clinician"
import * as reports from "./reports"
import * as twinHomeMarchRetest from "./twin-home-march-retest"
import * as reminderSet from "./reminder-set"
import * as twinHomeNoReportYet from "./twin-home-no-report-yet"
import * as systemsAllInRange from "./systems-all-in-range"
import * as bloodScore from "./blood-score"

export const screens: ScreenEntry[] = [
  screen("twin-system-heart", "1211:11034", systemHeart),
  screen("twin-a-page-cannot-be-read", "1211:11212", aPageCannotBeRead),
  screen("twin-whose-report-is-this", "1211:11248", whoseReportIsThis),
  screen("twin-proposed-twin-2-scan-or-pick-a-file-2", "1211:11561", scanOrPickAFile2),
  screen("twin-your-report-step-added", "1211:11731", yourReportStepAdded),
  screen("twin-retest-cannot-be-compared", "1211:11876", retestCannotBeCompared),
  screen("twin-declined-report-deleted", "1211:11948", declinedReportDeleted),
  screen("twin-twin-age-detail-clinician", "1215:46474", twinAgeDetailClinician),
  screen("twin-reports", "1215:46621", reports),
  screen("twin-twin-home-march-retest", "1215:46781", twinHomeMarchRetest),
  screen("twin-reminder-set", "1218:47018", reminderSet),
  screen("twin-twin-home-no-report-yet", "956:2422", twinHomeNoReportYet),
  screen("twin-systems-all-in-range", "1218:47134", systemsAllInRange),
  screen("twin-blood-score", "1218:47281", bloodScore),
]
