import { screen, type ScreenEntry } from "../../types"
import * as whatRohanGets from "./n3-what-rohan-gets"
import * as addAChild from "./add-a-child"
import * as twoSteps from "./k2-two-steps"
import * as idPhoto from "./k3-step-2-id-photo"
import * as idBeingChecked from "./k4-id-being-checked"
import * as consentForAarav from "./k5-consent-for-aarav"
import * as added from "./k6-added"
import * as idNotAccepted from "./k7-id-not-accepted"
import * as weekInReviewTogether from "./h3-week-in-review-together"
import * as largestText from "./l1-largest-text"
import * as digiLockerFailed from "./k8-digilocker-failed"
import * as waitingAaravsPhone from "./k9-waiting-aaravs-phone"

export const screens: ScreenEntry[] = [
  screen("family-n3-what-rohan-gets", "1248:57277", whatRohanGets),
  screen("family-add-a-child", "977:3884", addAChild),
  screen("family-k2-two-steps", "977:3940", twoSteps),
  screen("family-k3-step-2-id-photo", "979:1410", idPhoto),
  screen("family-k4-id-being-checked", "979:1468", idBeingChecked),
  screen("family-k5-consent-for-aarav", "1248:57541", consentForAarav),
  screen("family-k6-added", "977:4169", added),
  screen("family-k7-id-not-accepted", "1051:4297", idNotAccepted),
  screen("family-h3-week-in-review-together", "1255:57706", weekInReviewTogether),
  screen("family-l1-largest-text", "1255:57783", largestText),
  screen("family-k8-digilocker-failed", "1255:57897", digiLockerFailed),
  screen("family-k9-waiting-aaravs-phone", "1255:57970", waitingAaravsPhone),
]
