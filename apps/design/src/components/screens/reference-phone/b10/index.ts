import { screen, type ScreenEntry } from "../../types"
import * as whiteFirstRunCode from "./white-first-run-code"
import * as whiteFirstRunYou from "./white-first-run-you"
import * as whiteFirstRunChoices from "./white-first-run-choices"
import * as whiteFirstRunWearable from "./white-first-run-wearable"
import * as quickLogReceipt from "./quick-log-receipt"
import * as quickLogType from "./quick-log-type"
import * as quickLogMore from "./quick-log-more"
import * as quickLogClarify from "./quick-log-clarify"
import * as quickLogUrgent from "./quick-log-urgent"
import * as quickLogFirstRun from "./quick-log-first-run"
import * as predictWhiteScore from "./predict-white-score"
import * as predictWhiteVariantFormLine from "./predict-white-variant-form-line"
import * as predictWhiteVariantFormDots from "./predict-white-variant-form-dots"

export const screens: ScreenEntry[] = [
  screen("reference-phone-white-first-run-code", "903:6482", whiteFirstRunCode),
  screen("reference-phone-white-first-run-you", "903:6499", whiteFirstRunYou),
  screen("reference-phone-white-first-run-choices", "903:6520", whiteFirstRunChoices),
  screen("reference-phone-white-first-run-wearable", "903:6546", whiteFirstRunWearable),
  screen("reference-phone-quick-log-receipt", "903:5697", quickLogReceipt),
  screen("reference-phone-quick-log-type", "903:5730", quickLogType),
  screen("reference-phone-quick-log-more", "903:5748", quickLogMore),
  screen("reference-phone-quick-log-clarify", "903:5797", quickLogClarify),
  screen("reference-phone-quick-log-urgent", "903:5819", quickLogUrgent),
  screen("reference-phone-quick-log-first-run", "903:5832", quickLogFirstRun),
  screen("reference-phone-predict-white-score", "903:6182", predictWhiteScore),
  screen("reference-phone-predict-white-variant-form-line", "903:6204", predictWhiteVariantFormLine),
  screen("reference-phone-predict-white-variant-form-dots", "903:6239", predictWhiteVariantFormDots),
]
