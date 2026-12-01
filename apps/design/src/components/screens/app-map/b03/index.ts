import { screen, type ScreenEntry } from "../../types"
import * as reviewExtractedReport from "./review-extracted-report"
import * as connectAWearable from "./connect-a-wearable"
import * as sheetSourceComparison from "./sheet-source-comparison"
import * as sheetHowSureAreWe from "./sheet-how-sure-are-we"
import * as iphone18Pro178 from "./iphone-18-pro-178"
import * as glucoseOverview from "./glucose-overview"
import * as generalGlucose from "./general-glucose"
import * as allowNotifications from "./allow-notifications"
import * as fastingGlucose from "./fasting-glucose"
import * as postMealGlucose from "./post-meal-glucose"
import * as learningYourNormal from "./learning-your-normal-night-6-of-14"
import * as plansHome from "./plans-home"
import * as nutritionToday from "./nutrition-today"
import * as glucoseByTiming from "./wearable-glucose-meter-cgm-or-lab-glucose-fastin"

export const screens: ScreenEntry[] = [
  screen("app-map-review-extracted-report", "915:11351", reviewExtractedReport),
  screen("app-map-connect-a-wearable", "915:2595", connectAWearable),
  screen("app-map-sheet-source-comparison", "915:7289", sheetSourceComparison),
  screen("app-map-sheet-how-sure-are-we", "915:7363", sheetHowSureAreWe),
  screen("app-map-iphone-18-pro-178", "915:11425", iphone18Pro178),
  screen("app-map-glucose-overview", "915:6617", glucoseOverview),
  screen("app-map-general-glucose", "915:6663", generalGlucose),
  screen("app-map-allow-notifications", "915:2652", allowNotifications),
  screen("app-map-fasting-glucose", "915:6772", fastingGlucose),
  screen("app-map-post-meal-glucose", "915:6812", postMealGlucose),
  screen("app-map-learning-your-normal-night-6-of-14", "915:2670", learningYourNormal),
  screen("app-map-plans-home", "915:12293", plansHome),
  screen("app-map-nutrition-today", "915:12456", nutritionToday),
  screen("app-map-wearable-glucose-meter-cgm-or-lab-glucose-fastin", "915:6715", glucoseByTiming),
]
