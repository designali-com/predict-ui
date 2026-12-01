import { screen, type ScreenEntry } from "../../types"
import * as exerciseMinutes from "./exercise-minutes"
import * as editPatient from "./edit-patient"
import * as removePatient from "./remove-patient"
import * as doctorProfile from "./doctor-profile"
import * as whatYouShareWithMum from "./what-you-share-with-mum"
import * as iphone18Pro196 from "./iphone-18-pro-196"
import * as iphone18Pro197 from "./iphone-18-pro-197"
import * as iphone18Pro198 from "./iphone-18-pro-198-2"
import * as estimatedVo2Max from "./estimated-vo2-max"
import * as careTeam from "./care-team"
import * as bookAVisit from "./book-a-visit"
import * as pay from "./pay"
import * as booked from "./booked"
import * as patientWearableMetricsList from "./patient-wearable-metrics-list"

export const screens: ScreenEntry[] = [
  screen("app-map-exercise-minutes", "915:4734", exerciseMinutes),
  screen("app-map-edit-patient", "915:11672", editPatient),
  screen("app-map-remove-patient", "915:11704", removePatient),
  screen("app-map-doctor-profile", "915:11839", doctorProfile),
  screen("app-map-what-you-share-with-mum", "917:1254", whatYouShareWithMum),
  screen("app-map-iphone-18-pro-196", "917:1332", iphone18Pro196),
  screen("app-map-iphone-18-pro-197", "917:1398", iphone18Pro197),
  screen("app-map-iphone-18-pro-198-2", "917:1468", iphone18Pro198),
  screen("app-map-estimated-vo2-max", "915:4774", estimatedVo2Max),
  screen("app-map-care-team", "915:5947", careTeam),
  screen("app-map-book-a-visit", "915:5998", bookAVisit),
  screen("app-map-pay", "915:6027", pay),
  screen("app-map-booked", "915:6072", booked),
  screen("app-map-patient-wearable-metrics-list", "915:11978", patientWearableMetricsList),
]
