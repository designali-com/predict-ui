import { screen, type ScreenEntry } from "../../types"
import * as iphone18Pro199 from "./iphone-18-pro-199"
import * as patientDashboard from "./patient-dashboard"
import * as timeFellAsleepAndTimeWoke from "./time-fell-asleep-and-time-woke"
import * as iphone18Pro1922 from "./iphone-18-pro-192-2"
import * as inviteSomeone from "./invite-someone"
import * as recoveryModeIsOn from "./recovery-mode-is-on"
import * as nutritionAndDiet from "./nutrition-and-diet"
import * as exercises from "./exercises"
import * as prescriptions from "./prescriptions"
import * as mumSharedWithYou from "./mum-shared-with-you"
import * as activityOverview from "./activity-overview"
import * as steps from "./steps"
import * as distance from "./distance"
import * as activeEnergy from "./active-energy"

export const screens: ScreenEntry[] = [
  screen("app-map-iphone-18-pro-199", "917:3363", iphone18Pro199),
  screen("app-map-patient-dashboard", "915:11633", patientDashboard),
  screen("app-map-time-fell-asleep-and-time-woke", "915:4275", timeFellAsleepAndTimeWoke),
  screen("app-map-iphone-18-pro-192-2", "917:981", iphone18Pro1922),
  screen("app-map-invite-someone", "917:1108", inviteSomeone),
  screen("app-map-recovery-mode-is-on", "917:3465", recoveryModeIsOn),
  screen("app-map-nutrition-and-diet", "915:11736", nutritionAndDiet),
  screen("app-map-exercises", "915:11768", exercises),
  screen("app-map-prescriptions", "915:11809", prescriptions),
  screen("app-map-mum-shared-with-you", "917:1169", mumSharedWithYou),
  screen("app-map-activity-overview", "915:4559", activityOverview),
  screen("app-map-steps", "915:4614", steps),
  screen("app-map-distance", "915:4654", distance),
  screen("app-map-active-energy", "915:4694", activeEnergy),
]
