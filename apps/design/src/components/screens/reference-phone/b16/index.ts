import { screen, type ScreenEntry } from "../../types"
import * as weightAndBody from "./wearable-weight-and-body-generic-weight-and-body"
import * as homeScaleOverview from "./wearable-home-scale-home-scale-overview"
import * as homeScaleBodyFat from "./wearable-home-scale-body-fat"
import * as fatFreeMass from "./wearable-home-scale-fat-free-mass"
import * as bodyWater from "./wearable-home-scale-body-water"
import * as phaseAngle from "./wearable-clinic-analyser-phase-angle"
import * as visceralFatArea from "./wearable-clinic-analyser-visceral-fat-area"
import * as dxaOverview from "./wearable-dxa-reserved-dxa-overview-reserved"
import * as dxaBodyFat from "./wearable-dxa-reserved-dxa-body-fat-reserved"
import * as dxaFatMass from "./wearable-dxa-reserved-dxa-fat-mass-reserved"
import * as dxaLeanMass from "./wearable-dxa-reserved-dxa-lean-mass-reserved"
import * as patientList from "./doctor-dashboard-patient-list"
import * as addPatient from "./doctor-dashboard-add-patient"

export const screens: ScreenEntry[] = [
  screen("reference-phone-wearable-weight-and-body-generic-weight-and-body", "903:8330", weightAndBody),
  screen("reference-phone-wearable-home-scale-home-scale-overview", "903:8366", homeScaleOverview),
  screen("reference-phone-wearable-home-scale-body-fat", "903:8407", homeScaleBodyFat),
  screen("reference-phone-wearable-home-scale-fat-free-mass", "903:8442", fatFreeMass),
  screen("reference-phone-wearable-home-scale-body-water", "903:8477", bodyWater),
  screen("reference-phone-wearable-clinic-analyser-phase-angle", "903:8741", phaseAngle),
  screen("reference-phone-wearable-clinic-analyser-visceral-fat-area", "903:8776", visceralFatArea),
  screen("reference-phone-wearable-dxa-reserved-dxa-overview-reserved", "903:9060", dxaOverview),
  screen("reference-phone-wearable-dxa-reserved-dxa-body-fat-reserved", "903:9092", dxaBodyFat),
  screen("reference-phone-wearable-dxa-reserved-dxa-fat-mass-reserved", "903:9127", dxaFatMass),
  screen("reference-phone-wearable-dxa-reserved-dxa-lean-mass-reserved", "903:9162", dxaLeanMass),
  screen("reference-phone-doctor-dashboard-patient-list", "903:9201", patientList),
  screen("reference-phone-doctor-dashboard-add-patient", "903:9238", addPatient),
]
