import { screen, type ScreenEntry } from "../../types"
import * as metricDetailWithTrend from "./metric-detail-with-trend"
import * as sourceComparison from "./source-comparison"
import * as dataQualityAndCoverage from "./data-quality-and-coverage"
import * as deviceStatus from "./device-status"
import * as comparisonWithPatientBaseline from "./comparison-with-patient-baseline"
import * as shareOrExport from "./share-or-export"
import * as bookABloodTest from "./book-a-blood-test"
import * as youProfile from "./you-profile"
import * as exportYourData from "./export-your-data"
import * as deleteAccountConfirm from "./delete-account-confirm"
import * as devices from "./devices"
import * as notificationsSettings from "./notifications-settings"
import * as consent from "./consent"
import * as accessLog from "./access-log"

export const screens: ScreenEntry[] = [
  screen("app-map-metric-detail-with-trend", "915:12017", metricDetailWithTrend),
  screen("app-map-source-comparison", "915:12054", sourceComparison),
  screen("app-map-data-quality-and-coverage", "915:12080", dataQualityAndCoverage),
  screen("app-map-device-status", "915:12111", deviceStatus),
  screen("app-map-comparison-with-patient-baseline", "915:12145", comparisonWithPatientBaseline),
  screen("app-map-share-or-export", "915:12195", shareOrExport),
  screen("app-map-book-a-blood-test", "915:6091", bookABloodTest),
  screen("app-map-you-profile", "915:6118", youProfile),
  screen("app-map-export-your-data", "915:6339", exportYourData),
  screen("app-map-delete-account-confirm", "915:6361", deleteAccountConfirm),
  screen("app-map-devices", "915:6184", devices),
  screen("app-map-notifications-settings", "915:6221", notificationsSettings),
  screen("app-map-consent", "915:6262", consent),
  screen("app-map-access-log", "915:6297", accessLog),
]
