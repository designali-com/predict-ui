import { desktopScreen, type ScreenEntry } from "../../types"
import * as todayStaleData from "./today-stale-data"
import * as twinReports from "./twin-reports"
import * as twinReportReview from "./twin-report-review"
import * as plansSupplement from "./plans-supplement"
import * as plansTrialSetup from "./plans-trial-setup"
import * as startLearningPeriod from "./start-learning-period"
import * as startSources from "./start-sources"
import * as todayMetricDetail from "./today-metric-detail"
import * as todayWinBack from "./today-win-back"
import * as twinReportContext from "./twin-report-context"
import * as twinRetest from "./twin-retest"
import * as plansTrialRun from "./plans-trial-run"
import * as plansTrialResult from "./plans-trial-result"
import * as todayReminders from "./today-reminders"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-today-stale-data", "903:10891", todayStaleData),
  desktopScreen("reference-desktop-twin-reports", "903:11539", twinReports),
  desktopScreen("reference-desktop-twin-report-review", "903:11610", twinReportReview),
  desktopScreen("reference-desktop-plans-supplement", "903:12167", plansSupplement),
  desktopScreen("reference-desktop-plans-trial-setup", "903:12224", plansTrialSetup),
  desktopScreen("reference-desktop-start-learning-period", "903:10312", startLearningPeriod),
  desktopScreen("reference-desktop-start-sources", "903:10364", startSources),
  desktopScreen("reference-desktop-today-metric-detail", "903:10937", todayMetricDetail),
  desktopScreen("reference-desktop-today-win-back", "903:11002", todayWinBack),
  desktopScreen("reference-desktop-twin-report-context", "903:11667", twinReportContext),
  desktopScreen("reference-desktop-twin-retest", "903:11724", twinRetest),
  desktopScreen("reference-desktop-plans-trial-run", "903:12281", plansTrialRun),
  desktopScreen("reference-desktop-plans-trial-result", "903:12333", plansTrialResult),
  desktopScreen("reference-desktop-today-reminders", "903:11048", todayReminders),
]
