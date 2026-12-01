import { screen, type ScreenEntry } from "../../types"
import * as welcomeAndNumber from "./1-welcome-and-number"
import * as code from "./2-code"
import * as findYourTest from "./3-find-your-test"
import * as whatPredictKeeps from "./4-what-predict-keeps"
import * as firstDayOnToday from "./5-first-day-on-today"
import * as welcomeFromAFamilyInvite from "./1d-welcome-from-a-family-invite"
import * as yourInviteAfterSigningIn from "./5e-your-invite-after-signing-in"
import * as lostYourNumber from "./1a-lost-your-number"
import * as codeDoesNotMatch from "./2b-code-does-not-match"
import * as codeExpired from "./2c-code-expired"
import * as tooManyTries from "./2d-too-many-tries"
import * as aParentOrGuardianAgrees from "./3a-a-parent-or-guardian-agrees"
import * as privacyNotice from "./4a-privacy-notice"

export const screens: ScreenEntry[] = [
  screen("onboarding-1-welcome-and-number", "931:969", welcomeAndNumber),
  screen("onboarding-2-code", "931:990", code),
  screen("onboarding-3-find-your-test", "931:1105", findYourTest),
  screen("onboarding-4-what-predict-keeps", "931:1058", whatPredictKeeps),
  screen("onboarding-5-first-day-on-today", "931:1135", firstDayOnToday),
  screen("onboarding-1d-welcome-from-a-family-invite", "1015:7359", welcomeFromAFamilyInvite),
  screen("onboarding-5e-your-invite-after-signing-in", "1015:7387", yourInviteAfterSigningIn),
  screen("onboarding-1a-lost-your-number", "933:970", lostYourNumber),
  screen("onboarding-2b-code-does-not-match", "931:1020", codeDoesNotMatch),
  screen("onboarding-2c-code-expired", "933:992", codeExpired),
  screen("onboarding-2d-too-many-tries", "933:1027", tooManyTries),
  screen("onboarding-3a-a-parent-or-guardian-agrees", "981:1437", aParentOrGuardianAgrees),
  screen("onboarding-4a-privacy-notice", "933:1062", privacyNotice),
]
