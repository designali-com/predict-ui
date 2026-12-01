import { screen, type ScreenEntry } from "../../types"
import * as removePatient from "./remove-patient"
import * as removePatientDone from "./remove-patient-done"
import * as shareOrExport from "./share-or-export"
import * as shareOrExportResults from "./share-or-export-results"
import * as clinicianProfile from "./clinician-profile"
import * as pageForYourVisit from "./page-for-your-visit"
import * as patientPlan from "./patient-plan"
import * as medicines from "./medicines"
import * as findAMedicine from "./find-a-medicine"
import * as doseAndTiming from "./dose-and-timing"
import * as prescriptionDraft from "./prescription-draft"
import * as prescriptionIssued from "./prescription-issued"
import * as addAsTyped from "./add-as-typed"
import * as doseNeedsFixing from "./dose-needs-fixing"

export const screens: ScreenEntry[] = [
  screen("doctor-remove-patient", "1270:45132", removePatient),
  screen("doctor-remove-patient-done", "1270:45382", removePatientDone),
  screen("doctor-share-or-export", "1270:45775", shareOrExport),
  screen("doctor-share-or-export-results", "1270:45921", shareOrExportResults),
  screen("doctor-clinician-profile", "1270:46203", clinicianProfile),
  screen("doctor-page-for-your-visit", "1270:46394", pageForYourVisit),
  screen("doctor-patient-plan", "1270:46547", patientPlan),
  screen("doctor-medicines", "1270:46687", medicines),
  screen("doctor-find-a-medicine", "1270:46833", findAMedicine),
  screen("doctor-dose-and-timing", "1270:46996", doseAndTiming),
  screen("doctor-prescription-draft", "1270:47150", prescriptionDraft),
  screen("doctor-prescription-issued", "1270:47283", prescriptionIssued),
  screen("doctor-add-as-typed", "1270:47407", addAsTyped),
  screen("doctor-dose-needs-fixing", "1270:47492", doseNeedsFixing),
]
