import { screen, type ScreenEntry } from "../../types"
import * as respiratoryRate from "./respiratory-rate"
import * as fatFreeMass from "./fat-free-mass"
import * as bodyWater from "./body-water"
import * as cameraPointAtMeal from "./camera-point-at-meal"
import * as reportScanCamera from "./report-scan-camera"
import * as medicinesToday from "./medicines-today"
import * as coachMarkHoldToTalk from "./coach-mark-hold-to-talk"
import * as chatConfirmRun from "./chat-confirm-run"
import * as clarifyWhichOne from "./clarify-which-one"
import * as homeLearningNight6Of14 from "./home-learning-night-6-of-14"
import * as overnightSpo2 from "./overnight-spo2"
import * as spotSpo2 from "./spot-spo2"
import * as mealEstimateDalRotiCurd from "./meal-estimate-dal-roti-curd"
import * as barcodeScan from "./barcode-scan"

export const screens: ScreenEntry[] = [
  screen("app-map-respiratory-rate", "915:2934", respiratoryRate),
  screen("app-map-fat-free-mass", "915:7060", fatFreeMass),
  screen("app-map-body-water", "915:7100", bodyWater),
  screen("app-map-camera-point-at-meal", "915:1094", cameraPointAtMeal),
  screen("app-map-report-scan-camera", "915:1158", reportScanCamera),
  screen("app-map-medicines-today", "915:1181", medicinesToday),
  screen("app-map-coach-mark-hold-to-talk", "915:1076", coachMarkHoldToTalk),
  screen("app-map-chat-confirm-run", "915:1458", chatConfirmRun),
  screen("app-map-clarify-which-one", "915:1543", clarifyWhichOne),
  screen("app-map-home-learning-night-6-of-14", "915:5273", homeLearningNight6Of14),
  screen("app-map-overnight-spo2", "915:2974", overnightSpo2),
  screen("app-map-spot-spo2", "915:3014", spotSpo2),
  screen("app-map-meal-estimate-dal-roti-curd", "915:1109", mealEstimateDalRotiCurd),
  screen("app-map-barcode-scan", "915:1141", barcodeScan),
]
