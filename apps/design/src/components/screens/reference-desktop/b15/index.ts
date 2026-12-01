import { desktopScreen, type ScreenEntry } from "../../types"
import * as phaseAngle from "./wearable-clinic-analyser-phase-angle"
import * as visceralFatArea from "./wearable-clinic-analyser-visceral-fat-area"
import * as fellAsleepAndWoke from "./wearable-sleep-time-fell-asleep-and-time-woke"
import * as homeScaleOverview from "./wearable-home-scale-home-scale-overview"
import * as homeScaleBodyFat from "./wearable-home-scale-body-fat"
import * as doctorMetricsList from "./doctor-wearable-data-patient-wearable-metrics-li"
import * as doctorMetricDetail from "./doctor-wearable-data-metric-detail-with-trend"
import * as homeScaleFatFreeMass from "./wearable-home-scale-fat-free-mass"
import * as homeScaleBodyWater from "./wearable-home-scale-body-water"
import * as weightAndBody from "./wearable-weight-and-body-generic-weight-and-body"
import * as doctorSourceComparison from "./doctor-wearable-data-source-comparison"
import * as doctorDataQuality from "./doctor-wearable-data-data-quality-and-coverage"
import * as doctorPatientList from "./doctor-dashboard-patient-list"
import * as doctorAddPatient from "./doctor-dashboard-add-patient"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-wearable-clinic-analyser-phase-angle", "903:21481", phaseAngle),
  desktopScreen("reference-desktop-wearable-clinic-analyser-visceral-fat-area", "903:21546", visceralFatArea),
  desktopScreen("reference-desktop-wearable-sleep-time-fell-asleep-and-time-woke", "903:19679", fellAsleepAndWoke),
  desktopScreen("reference-desktop-wearable-home-scale-home-scale-overview", "903:20806", homeScaleOverview),
  desktopScreen("reference-desktop-wearable-home-scale-body-fat", "903:20877", homeScaleBodyFat),
  desktopScreen("reference-desktop-doctor-wearable-data-patient-wearable-metrics-li", "903:22927", doctorMetricsList),
  desktopScreen("reference-desktop-doctor-wearable-data-metric-detail-with-trend", "903:22992", doctorMetricDetail),
  desktopScreen("reference-desktop-wearable-home-scale-fat-free-mass", "903:20942", homeScaleFatFreeMass),
  desktopScreen("reference-desktop-wearable-home-scale-body-water", "903:21007", homeScaleBodyWater),
  desktopScreen("reference-desktop-wearable-weight-and-body-generic-weight-and-body", "903:20740", weightAndBody),
  desktopScreen("reference-desktop-doctor-wearable-data-source-comparison", "903:23053", doctorSourceComparison),
  desktopScreen("reference-desktop-doctor-wearable-data-data-quality-and-coverage", "903:23103", doctorDataQuality),
  desktopScreen("reference-desktop-doctor-dashboard-patient-list", "903:22409", doctorPatientList),
  desktopScreen("reference-desktop-doctor-dashboard-add-patient", "903:22476", doctorAddPatient),
]
