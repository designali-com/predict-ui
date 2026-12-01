import { screen, type ScreenEntry } from "../../types"
import * as symptoms from "./symptoms"
import * as shortcuts from "./shortcuts"
import * as lockScreenWidgetPrompt from "./lock-screen-widget-prompt"
import * as todaysLogChatDay from "./todays-log-chat-day"
import * as firstRunLogYourFirstMeal from "./first-run-log-your-first-meal"
import * as notificationLogYourLunch from "./notification-log-your-lunch"
import * as notificationTimeForYourDose from "./notification-time-for-your-dose"
import * as notificationLooksLikeAWorkout from "./notification-looks-like-a-workout"
import * as notificationBloodDrawTomorrow from "./notification-blood-draw-tomorrow"
import * as notificationSavedOffline from "./notification-saved-offline"
import * as fatFreeMass2 from "./fat-free-mass-2"
import * as totalBodyWater from "./total-body-water"
import * as visceralFatArea from "./visceral-fat-area"
import * as skinTemperatureDeviation from "./skin-temperature-deviation"

export const screens: ScreenEntry[] = [
  screen("app-map-symptoms", "915:1348", symptoms),
  screen("app-map-shortcuts", "915:1392", shortcuts),
  screen("app-map-lock-screen-widget-prompt", "915:1440", lockScreenWidgetPrompt),
  screen("app-map-todays-log-chat-day", "915:1489", todaysLogChatDay),
  screen("app-map-first-run-log-your-first-meal", "915:1591", firstRunLogYourFirstMeal),
  screen("app-map-notification-log-your-lunch", "915:1611", notificationLogYourLunch),
  screen("app-map-notification-time-for-your-dose", "915:1631", notificationTimeForYourDose),
  screen("app-map-notification-looks-like-a-workout", "915:1651", notificationLooksLikeAWorkout),
  screen("app-map-notification-blood-draw-tomorrow", "915:1671", notificationBloodDrawTomorrow),
  screen("app-map-notification-saved-offline", "915:1691", notificationSavedOffline),
  screen("app-map-fat-free-mass-2", "915:7709", fatFreeMass2),
  screen("app-map-total-body-water", "915:7789", totalBodyWater),
  screen("app-map-visceral-fat-area", "915:7869", visceralFatArea),
  screen("app-map-skin-temperature-deviation", "915:3423", skinTemperatureDeviation),
]
