import { screen, type ScreenEntry } from "../../types"
import * as addGlucoseReading from "./add-glucose-reading"
import * as glp1ThisWeek from "./glp-1-this-week"
import * as trialInProgress from "./trial-in-progress"
import * as modes from "./modes"
import * as heartOverview from "./heart-overview"
import * as restingHeartRate from "./resting-heart-rate"
import * as welcomeFirstRun from "./welcome-first-run"
import * as yourNumberPhoneEntry from "./your-number-phone-entry"
import * as enterTheCodeOtp from "./enter-the-code-otp"
import * as aboutYouNameAndBirthDate from "./about-you-name-and-birth-date"
import * as yourChoicesConsent from "./your-choices-consent"
import * as wearableConnect from "./wearable-connect"
import * as whatPredictReadsPermissions from "./what-predict-reads-permissions"
import * as firstSync60Percent from "./first-sync-60-percent"

export const screens: ScreenEntry[] = [
  screen("app-map-add-glucose-reading", "915:6858", addGlucoseReading),
  screen("app-map-glp-1-this-week", "915:12610", glp1ThisWeek),
  screen("app-map-trial-in-progress", "915:12851", trialInProgress),
  screen("app-map-modes", "915:12984", modes),
  screen("app-map-heart-overview", "915:634", heartOverview),
  screen("app-map-resting-heart-rate", "915:680", restingHeartRate),
  screen("app-map-welcome-first-run", "915:3590", welcomeFirstRun),
  screen("app-map-your-number-phone-entry", "915:3605", yourNumberPhoneEntry),
  screen("app-map-enter-the-code-otp", "915:3625", enterTheCodeOtp),
  screen("app-map-about-you-name-and-birth-date", "915:3645", aboutYouNameAndBirthDate),
  screen("app-map-your-choices-consent", "915:3669", yourChoicesConsent),
  screen("app-map-wearable-connect", "915:3698", wearableConnect),
  screen("app-map-what-predict-reads-permissions", "915:3734", whatPredictReadsPermissions),
  screen("app-map-first-sync-60-percent", "915:3770", firstSync60Percent),
]
