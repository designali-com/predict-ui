import { screen, type ScreenEntry } from "../../types"
import * as editPatient from "./doctor-dashboard-edit-patient"
import * as removePatient from "./doctor-dashboard-remove-patient"
import * as patientDashboard from "./doctor-dashboard-patient-dashboard"
import * as doctorProfile from "./doctor-dashboard-doctor-profile"
import * as metricsList from "./doctor-wearable-data-patient-wearable-metrics-li"
import * as metricDetail from "./doctor-wearable-data-metric-detail-with-trend"
import * as sourceComparison from "./doctor-wearable-data-source-comparison"
import * as dataQuality from "./doctor-wearable-data-data-quality-and-coverage"
import * as deviceStatus from "./doctor-wearable-data-device-status"
import * as baseline from "./doctor-wearable-data-comparison-with-patient-bas"
import * as nutrition from "./doctor-dashboard-nutrition-and-diet"
import * as exercises from "./doctor-dashboard-exercises"
import * as prescriptions from "./doctor-dashboard-prescriptions"
import * as shareExport from "./doctor-wearable-data-share-or-export"

export const screens: ScreenEntry[] = [
  screen("reference-phone-doctor-dashboard-edit-patient", "903:9264", editPatient),
  screen("reference-phone-doctor-dashboard-remove-patient", "903:9290", removePatient),
  screen("reference-phone-doctor-dashboard-patient-dashboard", "903:9310", patientDashboard),
  screen("reference-phone-doctor-dashboard-doctor-profile", "903:9342", doctorProfile),
  screen("reference-phone-doctor-wearable-data-patient-wearable-metrics-li", "903:9466", metricsList),
  screen("reference-phone-doctor-wearable-data-metric-detail-with-trend", "903:9502", metricDetail),
  screen("reference-phone-doctor-wearable-data-source-comparison", "903:9534", sourceComparison),
  screen("reference-phone-doctor-wearable-data-data-quality-and-coverage", "903:9555", dataQuality),
  screen("reference-phone-doctor-wearable-data-device-status", "903:9581", deviceStatus),
  screen("reference-phone-doctor-wearable-data-comparison-with-patient-bas", "903:9610", baseline),
  screen("reference-phone-doctor-dashboard-nutrition-and-diet", "903:9380", nutrition),
  screen("reference-phone-doctor-dashboard-exercises", "903:9403", exercises),
  screen("reference-phone-doctor-dashboard-prescriptions", "903:9435", prescriptions),
  screen("reference-phone-doctor-wearable-data-share-or-export", "903:9636", shareExport),
]
