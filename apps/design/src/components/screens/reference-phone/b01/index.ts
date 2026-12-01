import { screen, type ScreenEntry } from "../../types"
import * as startWelcome from "./start-welcome"
import * as startWelcome2 from "./start-welcome-2"
import * as startPhoneNumber from "./start-phone-number"
import * as startConsent from "./start-consent"
import * as startConsent2 from "./start-consent-2"
import * as startWelcome3 from "./start-welcome-3"
import * as iphone189 from "./iphone-18-pro-189"
import * as iphone194 from "./iphone-18-pro-194"
import * as iphone190 from "./iphone-18-pro-190"
import * as iphone191 from "./iphone-18-pro-191"
import * as iphone193 from "./iphone-18-pro-193"
import * as iphone195 from "./iphone-18-pro-195"
import * as iphone170 from "./iphone-18-pro-170"

export const screens: ScreenEntry[] = [
  screen("reference-phone-start-welcome", "903:151", startWelcome),
  screen("reference-phone-start-welcome-2", "903:118", startWelcome2),
  screen("reference-phone-start-phone-number", "903:161", startPhoneNumber),
  screen("reference-phone-start-consent", "903:177", startConsent),
  screen("reference-phone-start-consent-2", "903:210", startConsent2),
  screen("reference-phone-start-welcome-3", "903:156", startWelcome3),
  screen("reference-phone-iphone-18-pro-189", "903:368", iphone189),
  screen("reference-phone-iphone-18-pro-194", "903:1784", iphone194),
  screen("reference-phone-iphone-18-pro-190", "903:1925", iphone190),
  screen("reference-phone-iphone-18-pro-191", "903:2061", iphone191),
  screen("reference-phone-iphone-18-pro-193", "903:1090", iphone193),
  screen("reference-phone-iphone-18-pro-195", "903:1706", iphone195),
  screen("reference-phone-iphone-18-pro-170", "903:2471", iphone170),
]
