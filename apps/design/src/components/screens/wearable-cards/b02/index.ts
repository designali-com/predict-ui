import { screen, type ScreenEntry } from "../../types"
import * as vo2Max from "./vo2-max"
import * as bloodPressure from "./blood-pressure"
import * as glucose from "./glucose"
import * as glucoseSensor from "./glucose-sensor"
import * as weight from "./weight"
import * as bodyComposition from "./body-composition"
import * as bodyTemperature from "./body-temperature"
import * as allMetrics from "./all-metrics"
import * as allMetricsEnd from "./all-metrics-end"
import * as largestText from "./largest-text"

export const screens: ScreenEntry[] = [
  screen("wearable-cards-vo2-max", "1038:2391", vo2Max),
  screen("wearable-cards-blood-pressure", "1038:2476", bloodPressure),
  screen("wearable-cards-glucose", "1038:2567", glucose),
  screen("wearable-cards-glucose-sensor", "1038:2652", glucoseSensor),
  screen("wearable-cards-weight", "1038:2728", weight),
  screen("wearable-cards-body-composition", "1038:2821", bodyComposition),
  screen("wearable-cards-body-temperature", "1038:2903", bodyTemperature),
  screen("wearable-cards-all-metrics", "1038:3251", allMetrics),
  screen("wearable-cards-all-metrics-end", "1038:3689", allMetricsEnd),
  screen("wearable-cards-largest-text", "1039:4396", largestText),
]
