import { screen, type ScreenEntry } from "../../types"
import * as notificationsBlocked from "./5a-notifications-blocked"
import * as youWillBeTold from "./5b-you-will-be-told"
import * as laterThanExpected from "./5c-later-than-expected"
import * as privacyNoticeScrolled from "./4a-privacy-notice-scrolled"
import * as typingTheNumber from "./1b-typing-the-number"
import * as noConnection from "./1c-no-connection"
import * as whatsappDidNotDeliver from "./2e-whatsapp-did-not-deliver"
import * as sentBySms from "./2f-sent-by-sms"
import * as waitingForGuardian from "./3b-waiting-for-a-parent-or-guardian"
import * as theyDidNotAgree from "./3c-they-did-not-agree"
import * as theRequestEnded from "./3d-the-request-ended"
import * as noTestFound from "./5d-no-test-found"
import * as keepOrDelete from "./2g-keep-or-delete-after-the-code"

export const screens: ScreenEntry[] = [
  screen("onboarding-5a-notifications-blocked", "933:1117", notificationsBlocked),
  screen("onboarding-5b-you-will-be-told", "1011:2354", youWillBeTold),
  screen("onboarding-5c-later-than-expected", "1011:2481", laterThanExpected),
  screen("onboarding-4a-privacy-notice-scrolled", "1071:4485", privacyNoticeScrolled),
  screen("onboarding-1b-typing-the-number", "1012:1991", typingTheNumber),
  screen("onboarding-1c-no-connection", "1012:2019", noConnection),
  screen("onboarding-2e-whatsapp-did-not-deliver", "1012:2045", whatsappDidNotDeliver),
  screen("onboarding-2f-sent-by-sms", "1012:2077", sentBySms),
  screen("onboarding-3b-waiting-for-a-parent-or-guardian", "1012:2106", waitingForGuardian),
  screen("onboarding-3c-they-did-not-agree", "1012:2126", theyDidNotAgree),
  screen("onboarding-3d-the-request-ended", "1012:2146", theRequestEnded),
  screen("onboarding-5d-no-test-found", "1011:2608", noTestFound),
  screen("onboarding-2g-keep-or-delete-after-the-code", "1015:7336", keepOrDelete),
]
