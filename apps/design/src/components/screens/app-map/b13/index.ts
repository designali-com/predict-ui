import { screen, type ScreenEntry } from "../../types"
import * as iphone18Pro192 from "./iphone-18-pro-192"
import * as iphone18Pro198 from "./iphone-18-pro-198"
import * as iphone18Pro205 from "./iphone-18-pro-205"
import * as welcomeBackAfter9Days from "./welcome-back-after-9-days"
import * as dataIsADayOldSyncStale from "./data-is-a-day-old-sync-stale"
import * as remindersSettings from "./reminders-settings"
import * as restingHeartRateChart from "./resting-heart-rate-chart"
import * as patientList from "./patient-list"
import * as addPatient from "./add-patient"
import * as deepSleep from "./deep-sleep"
import * as remSleep from "./rem-sleep"
import * as lightSleep from "./light-sleep"
import * as awakeTime from "./awake-time"
import * as streakDays14DayList from "./streak-days-14-day-list"

export const screens: ScreenEntry[] = [
  screen("app-map-iphone-18-pro-192", "917:2768", iphone18Pro192),
  screen("app-map-iphone-18-pro-198", "917:2995", iphone18Pro198),
  screen("app-map-iphone-18-pro-205", "917:3231", iphone18Pro205),
  screen("app-map-welcome-back-after-9-days", "917:3547", welcomeBackAfter9Days),
  screen("app-map-data-is-a-day-old-sync-stale", "917:3636", dataIsADayOldSyncStale),
  screen("app-map-reminders-settings", "917:3720", remindersSettings),
  screen("app-map-resting-heart-rate-chart", "917:3815", restingHeartRateChart),
  screen("app-map-patient-list", "915:11552", patientList),
  screen("app-map-add-patient", "915:11598", addPatient),
  screen("app-map-deep-sleep", "915:4075", deepSleep),
  screen("app-map-rem-sleep", "915:4115", remSleep),
  screen("app-map-light-sleep", "915:4155", lightSleep),
  screen("app-map-awake-time", "915:4195", awakeTime),
  screen("app-map-streak-days-14-day-list", "917:2544", streakDays14DayList),
]
