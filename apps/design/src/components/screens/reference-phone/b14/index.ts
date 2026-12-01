import { screen, type ScreenEntry } from "../../types"
import * as bloodPressure from "./wearable-blood-pressure-systolic-and-diastolic"
import * as addBloodPressure from "./wearable-blood-pressure-add-blood-pressure-readi"
import * as allMeasures from "./wearable-shared-all-measures-list"
import * as sourcesConflict from "./wearable-shared-state-sources-conflict"
import * as noValue from "./wearable-shared-state-no-value"
import * as youngBaseline from "./wearable-shared-state-young-baseline"
import * as proxyValue from "./wearable-shared-state-proxy-value"
import * as sourceComparison from "./wearable-shared-sheet-source-comparison"
import * as awakeTime from "./wearable-sleep-awake-time"
import * as sleepEfficiency from "./wearable-sleep-sleep-efficiency"
import * as fellAsleep from "./wearable-sleep-time-fell-asleep-and-time-woke"
import * as activityOverview from "./wearable-activity-activity-overview"
import * as steps from "./wearable-activity-steps"

export const screens: ScreenEntry[] = [
  screen("reference-phone-wearable-blood-pressure-systolic-and-diastolic", "903:8039", bloodPressure),
  screen("reference-phone-wearable-blood-pressure-add-blood-pressure-readi", "903:8074", addBloodPressure),
  screen("reference-phone-wearable-shared-all-measures-list", "903:8815", allMeasures),
  screen("reference-phone-wearable-shared-state-sources-conflict", "903:8874", sourcesConflict),
  screen("reference-phone-wearable-shared-state-no-value", "903:8887", noValue),
  screen("reference-phone-wearable-shared-state-young-baseline", "903:8899", youngBaseline),
  screen("reference-phone-wearable-shared-state-proxy-value", "903:8911", proxyValue),
  screen("reference-phone-wearable-shared-sheet-source-comparison", "903:8923", sourceComparison),
  screen("reference-phone-wearable-sleep-awake-time", "903:7681", awakeTime),
  screen("reference-phone-wearable-sleep-sleep-efficiency", "903:7716", sleepEfficiency),
  screen("reference-phone-wearable-sleep-time-fell-asleep-and-time-woke", "903:7751", fellAsleep),
  screen("reference-phone-wearable-activity-activity-overview", "903:7779", activityOverview),
  screen("reference-phone-wearable-activity-steps", "903:7829", steps),
]
