import { screen, type ScreenEntry } from "../../types"
import * as quickLogMood from "./quick-log-mood"
import * as quickLogWorkout from "./quick-log-workout"
import * as quickLogDrinks from "./quick-log-drinks"
import * as quickLogVitals from "./quick-log-vitals"
import * as aiVoiceTabletRefusal from "./ai-voice-tablet-refusal"
import * as iphone18Pro2052 from "./iphone-18-pro-205-2"
import * as iphone18Pro206 from "./iphone-18-pro-206"
import * as iphone18Pro207 from "./iphone-18-pro-207"
import * as iphone18Pro208 from "./iphone-18-pro-208"
import * as iphone18Pro209 from "./iphone-18-pro-209"
import * as iphone18Pro210 from "./iphone-18-pro-210"
import * as quickLogSymptom from "./quick-log-symptom"
import * as quickLogLockScreen from "./quick-log-lock-screen"

export const screens: ScreenEntry[] = [
  screen("reference-phone-quick-log-mood", "903:5351", quickLogMood),
  screen("reference-phone-quick-log-workout", "903:5377", quickLogWorkout),
  screen("reference-phone-quick-log-drinks", "903:5403", quickLogDrinks),
  screen("reference-phone-quick-log-vitals", "903:5425", quickLogVitals),
  screen("reference-phone-ai-voice-tablet-refusal", "903:5047", aiVoiceTabletRefusal),
  screen("reference-phone-iphone-18-pro-205-2", "927:1834", iphone18Pro2052),
  screen("reference-phone-iphone-18-pro-206", "927:1923", iphone18Pro206),
  screen("reference-phone-iphone-18-pro-207", "927:2022", iphone18Pro207),
  screen("reference-phone-iphone-18-pro-208", "927:2100", iphone18Pro208),
  screen("reference-phone-iphone-18-pro-209", "927:2191", iphone18Pro209),
  screen("reference-phone-iphone-18-pro-210", "927:2287", iphone18Pro210),
  screen("reference-phone-quick-log-symptom", "903:5451", quickLogSymptom),
  screen("reference-phone-quick-log-lock-screen", "903:5490", quickLogLockScreen),
]
