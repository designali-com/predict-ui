import { desktopScreen, type ScreenEntry } from "../../types"
import * as deviceStatus from "./doctor-wearable-data-device-status"
import * as comparison from "./doctor-wearable-data-comparison-with-patient-bas"
import * as dxaOverview from "./wearable-dxa-reserved-dxa-overview-reserved"
import * as dxaBodyFat from "./wearable-dxa-reserved-dxa-body-fat-reserved"
import * as editPatient from "./doctor-dashboard-edit-patient"
import * as removePatient from "./doctor-dashboard-remove-patient"
import * as shareOrExport from "./doctor-wearable-data-share-or-export"
import * as dxaFatMass from "./wearable-dxa-reserved-dxa-fat-mass-reserved"
import * as dxaLeanMass from "./wearable-dxa-reserved-dxa-lean-mass-reserved"
import * as patientDashboard from "./doctor-dashboard-patient-dashboard"
import * as doctorProfile from "./doctor-dashboard-doctor-profile"
import * as nutrition from "./doctor-dashboard-nutrition-and-diet"
import * as exercises from "./doctor-dashboard-exercises"
import * as prescriptions from "./doctor-dashboard-prescriptions"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-doctor-wearable-data-device-status", "903:23158", deviceStatus),
  desktopScreen("reference-desktop-doctor-wearable-data-comparison-with-patient-bas", "903:23216", comparison),
  desktopScreen("reference-desktop-wearable-dxa-reserved-dxa-overview-reserved", "903:22148", dxaOverview),
  desktopScreen("reference-desktop-wearable-dxa-reserved-dxa-body-fat-reserved", "903:22210", dxaBodyFat),
  desktopScreen("reference-desktop-doctor-dashboard-edit-patient", "903:22529", editPatient),
  desktopScreen("reference-desktop-doctor-dashboard-remove-patient", "903:22582", removePatient),
  desktopScreen("reference-desktop-doctor-wearable-data-share-or-export", "903:23271", shareOrExport),
  desktopScreen("reference-desktop-wearable-dxa-reserved-dxa-fat-mass-reserved", "903:22275", dxaFatMass),
  desktopScreen("reference-desktop-wearable-dxa-reserved-dxa-lean-mass-reserved", "903:22340", dxaLeanMass),
  desktopScreen("reference-desktop-doctor-dashboard-patient-dashboard", "903:22622", patientDashboard),
  desktopScreen("reference-desktop-doctor-dashboard-doctor-profile", "903:22684", doctorProfile),
  desktopScreen("reference-desktop-doctor-dashboard-nutrition-and-diet", "903:22751", nutrition),
  desktopScreen("reference-desktop-doctor-dashboard-exercises", "903:22804", exercises),
  desktopScreen("reference-desktop-doctor-dashboard-prescriptions", "903:22866", prescriptions),
]
