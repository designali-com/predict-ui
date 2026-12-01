import { screen, type ScreenEntry } from "../../types"
import * as todayDayPickerWSelected from "./today-day-picker-w-selected"
import * as todayCardMuscleAge40 from "./today-card-muscle-age-40"
import * as sleepOverview from "./sleep-overview"
import * as timeAsleep from "./time-asleep"
import * as dxaFatMassReserved from "./dxa-fat-mass-reserved"
import * as sleepStages from "./sleep-stages"
import * as sleepEfficiency from "./sleep-efficiency"
import * as aiRefusalDosing from "./ai-refusal-dosing"
import * as wakeWordSettings from "./wake-word-settings"
import * as voiceSettings from "./voice-settings"
import * as todayCardBloodReport from "./today-card-blood-report"
import * as todayCardYourScore from "./today-card-your-score"
import * as todayCardYourStreak12Days from "./today-card-your-streak-12-days"
import * as dailyBrief from "./daily-brief"

export const screens: ScreenEntry[] = [
  screen("app-map-today-day-picker-w-selected", "917:1894", todayDayPickerWSelected),
  screen("app-map-today-card-muscle-age-40", "917:2182", todayCardMuscleAge40),
  screen("app-map-sleep-overview", "915:3949", sleepOverview),
  screen("app-map-time-asleep", "915:3996", timeAsleep),
  screen("app-map-dxa-fat-mass-reserved", "915:10337", dxaFatMassReserved),
  screen("app-map-sleep-stages", "915:4036", sleepStages),
  screen("app-map-sleep-efficiency", "915:4235", sleepEfficiency),
  screen("app-map-ai-refusal-dosing", "915:3183", aiRefusalDosing),
  screen("app-map-wake-word-settings", "915:3216", wakeWordSettings),
  screen("app-map-voice-settings", "915:3245", voiceSettings),
  screen("app-map-today-card-blood-report", "917:2040", todayCardBloodReport),
  screen("app-map-today-card-your-score", "917:2382", todayCardYourScore),
  screen("app-map-today-card-your-streak-12-days", "917:2463", todayCardYourStreak12Days),
  screen("app-map-daily-brief", "917:2674", dailyBrief),
]
