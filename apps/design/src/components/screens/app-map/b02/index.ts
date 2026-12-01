import { screen, type ScreenEntry } from "../../types"
import * as consentYourChoices from "./consent-your-choices"
import * as splashLoadingLogoNoText from "./splash-loading-logo-no-text"
import * as startLearningPeriod from "./start-learning-period"
import * as recoverYourAccount from "./recover-your-account"
import * as stateNoValue from "./state-no-value"
import * as stateYoungBaseline from "./state-young-baseline"
import * as stateSourcesConflict from "./state-sources-conflict"
import * as sheetDeviceSwitchOrGap from "./sheet-device-switch-or-gap"
import * as stateProxyValue from "./state-proxy-value"
import * as sheetFixIt from "./sheet-fix-it"
import * as fallbackSuggestions from "./fallback-suggestions"
import * as bloodScoreDaysSinceTest from "./blood-score-days-since-test"
import * as timeForARetestPrompt from "./time-for-a-retest-prompt"
import * as labReportsList from "./lab-reports-list"

export const screens: ScreenEntry[] = [
  screen("app-map-consent-your-choices", "915:2551", consentYourChoices),
  screen("app-map-splash-loading-logo-no-text", "915:2722", splashLoadingLogoNoText),
  screen("app-map-start-learning-period", "915:2732", startLearningPeriod),
  screen("app-map-recover-your-account", "915:2777", recoverYourAccount),
  screen("app-map-state-no-value", "915:7236", stateNoValue),
  screen("app-map-state-young-baseline", "915:7252", stateYoungBaseline),
  screen("app-map-state-sources-conflict", "915:7270", stateSourcesConflict),
  screen("app-map-sheet-device-switch-or-gap", "915:7318", sheetDeviceSwitchOrGap),
  screen("app-map-state-proxy-value", "915:7347", stateProxyValue),
  screen("app-map-sheet-fix-it", "915:7404", sheetFixIt),
  screen("app-map-fallback-suggestions", "915:7444", fallbackSuggestions),
  screen("app-map-blood-score-days-since-test", "915:11129", bloodScoreDaysSinceTest),
  screen("app-map-time-for-a-retest-prompt", "915:11197", timeForARetestPrompt),
  screen("app-map-lab-reports-list", "915:11265", labReportsList),
]
