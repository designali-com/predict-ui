import { screen, type ScreenEntry } from "../../types"
import * as iphone171 from "./iphone-18-pro-171"
import * as iphone172 from "./iphone-18-pro-172"
import * as iphone173 from "./iphone-18-pro-173"
import * as iphone174 from "./iphone-18-pro-174"
import * as iphone175 from "./iphone-18-pro-175"
import * as iphone175b from "./iphone-18-pro-175-2"
import * as iphone176 from "./iphone-18-pro-176"
import * as iphone177 from "./iphone-18-pro-177"
import * as iphone178 from "./iphone-18-pro-178"
import * as iphone179 from "./iphone-18-pro-179"
import * as iphone180 from "./iphone-18-pro-180"
import * as startWelcome4 from "./start-welcome-4"
import * as startConnectWearable from "./start-connect-wearable"

export const screens: ScreenEntry[] = [
  screen("reference-phone-iphone-18-pro-171", "903:2584", iphone171),
  screen("reference-phone-iphone-18-pro-172", "903:2675", iphone172),
  screen("reference-phone-iphone-18-pro-173", "903:3169", iphone173),
  screen("reference-phone-iphone-18-pro-174", "903:3228", iphone174),
  screen("reference-phone-iphone-18-pro-175", "903:3365", iphone175),
  screen("reference-phone-iphone-18-pro-175-2", "903:3476", iphone175b),
  screen("reference-phone-iphone-18-pro-176", "903:3565", iphone176),
  screen("reference-phone-iphone-18-pro-177", "903:3836", iphone177),
  screen("reference-phone-iphone-18-pro-178", "903:3763", iphone178),
  screen("reference-phone-iphone-18-pro-179", "903:3906", iphone179),
  screen("reference-phone-iphone-18-pro-180", "903:3976", iphone180),
  screen("reference-phone-start-welcome-4", "903:137", startWelcome4),
  screen("reference-phone-start-connect-wearable", "903:237", startConnectWearable),
]
