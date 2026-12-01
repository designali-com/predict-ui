import { screen, type ScreenEntry } from "../../types"
import * as startLearningPeriod from "./start-learning-period"
import * as startLearningPeriod2 from "./start-learning-period-2"
import * as iphone196 from "./iphone-18-pro-196"
import * as iphone197 from "./iphone-18-pro-197"
import * as iphone192 from "./iphone-18-pro-192"
import * as iphone198 from "./iphone-18-pro-198"
import * as iphone205 from "./iphone-18-pro-205"
import * as iphone176 from "./iphone-18-pro-176-2"
import * as iphone177 from "./iphone-18-pro-177-2"
import * as iphone178 from "./iphone-18-pro-178-2"
import * as iphone179 from "./iphone-18-pro-179-2"
import * as iphone180 from "./iphone-18-pro-180-2"
import * as iphone189 from "./iphone-18-pro-189-2"
import * as iphone190 from "./iphone-18-pro-190-2"

export const screens: ScreenEntry[] = [
  screen("reference-phone-start-learning-period", "903:285", startLearningPeriod),
  screen("reference-phone-start-learning-period-2", "903:331", startLearningPeriod2),
  screen("reference-phone-iphone-18-pro-196", "903:2255", iphone196),
  screen("reference-phone-iphone-18-pro-197", "903:2379", iphone197),
  screen("reference-phone-iphone-18-pro-192", "903:646", iphone192),
  screen("reference-phone-iphone-18-pro-198", "903:864", iphone198),
  screen("reference-phone-iphone-18-pro-205", "905:24333", iphone205),
  screen("reference-phone-iphone-18-pro-176-2", "903:2796", iphone176),
  screen("reference-phone-iphone-18-pro-177-2", "903:2877", iphone177),
  screen("reference-phone-iphone-18-pro-178-2", "903:2946", iphone178),
  screen("reference-phone-iphone-18-pro-179-2", "903:3113", iphone179),
  screen("reference-phone-iphone-18-pro-180-2", "903:3016", iphone180),
  screen("reference-phone-iphone-18-pro-189-2", "903:4213", iphone189),
  screen("reference-phone-iphone-18-pro-190-2", "903:3631", iphone190),
]
