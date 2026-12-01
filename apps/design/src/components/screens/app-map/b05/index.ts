import { screen, type ScreenEntry } from "../../types"
import * as homeWelcomeScore76 from "./home-welcome-score-76"
import * as yourReportSummary from "./your-report-summary"
import * as resultVitaminD from "./result-vitamin-d"
import * as walkingAverageHeartRate from "./walking-average-heart-rate"
import * as hourlyHeartRateMeanMinMax from "./hourly-heart-rate-mean-min-max"
import * as glp1NeedHelp from "./glp-1-need-help"
import * as trialResult from "./trial-result"
import * as weightAndBodyHistoryReadOnly from "./weight-and-body-history-read-only"
import * as welcomeWhite from "./welcome-white"
import * as yourNumberPhoneEntry2 from "./your-number-phone-entry-2"
import * as enterTheCodeOtp2 from "./enter-the-code-otp-2"
import * as isThisYouIdentityMatch from "./is-this-you-identity-match"
import * as predictWhiteYourChoices from "./predict-white-your-choices"
import * as homeReportReady from "./home-report-ready"

export const screens: ScreenEntry[] = [
  screen("app-map-home-welcome-score-76", "915:3792", homeWelcomeScore76),
  screen("app-map-your-report-summary", "915:3830", yourReportSummary),
  screen("app-map-result-vitamin-d", "915:3855", resultVitaminD),
  screen("app-map-walking-average-heart-rate", "915:720", walkingAverageHeartRate),
  screen("app-map-hourly-heart-rate-mean-min-max", "915:760", hourlyHeartRateMeanMinMax),
  screen("app-map-glp-1-need-help", "915:12685", glp1NeedHelp),
  screen("app-map-trial-result", "915:12913", trialResult),
  screen("app-map-weight-and-body-history-read-only", "915:6928", weightAndBodyHistoryReadOnly),
  screen("app-map-welcome-white", "915:5040", welcomeWhite),
  screen("app-map-your-number-phone-entry-2", "915:5055", yourNumberPhoneEntry2),
  screen("app-map-enter-the-code-otp-2", "915:5076", enterTheCodeOtp2),
  screen("app-map-is-this-you-identity-match", "915:5103", isThisYouIdentityMatch),
  screen("app-map-predict-white-your-choices", "915:5125", predictWhiteYourChoices),
  screen("app-map-home-report-ready", "915:5350", homeReportReady),
]
