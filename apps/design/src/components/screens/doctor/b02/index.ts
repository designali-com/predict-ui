import { screen, type ScreenEntry } from "../../types"
import * as addPatient from "./add-patient"
import * as inviteReady from "./invite-ready"
import * as invitedNotAgreed from "./invited-not-agreed"
import * as addPatientCheckTheNumber from "./add-patient-check-the-number"
import * as patientStoppedSharing from "./patient-stopped-sharing"
import * as metricThinData from "./metric-thin-data"
import * as reviewNotSaved from "./review-not-saved"
import * as physiotherapistPatients from "./physiotherapist-patients"
import * as proposedOnboarding5FirstDayOnToday from "./proposed-onboarding-5-first-day-on-today"
import * as messages from "./messages"
import * as messageNotSent from "./message-not-sent"
import * as moreMenu from "./more-menu"
import * as editPatient from "./edit-patient"
import * as editPatientSaved from "./edit-patient-saved"

export const screens: ScreenEntry[] = [
  screen("doctor-add-patient", "1270:43424", addPatient),
  screen("doctor-invite-ready", "1270:43544", inviteReady),
  screen("doctor-invited-not-agreed", "1270:43631", invitedNotAgreed),
  screen("doctor-add-patient-check-the-number", "1270:43714", addPatientCheckTheNumber),
  screen("doctor-patient-stopped-sharing", "1270:43776", patientStoppedSharing),
  screen("doctor-metric-thin-data", "1270:43907", metricThinData),
  screen("doctor-review-not-saved", "1270:43989", reviewNotSaved),
  screen("doctor-physiotherapist-patients", "1270:44237", physiotherapistPatients),
  screen("doctor-proposed-onboarding-5-first-day-on-today", "1270:7241", proposedOnboarding5FirstDayOnToday),
  screen("doctor-messages", "1270:44381", messages),
  screen("doctor-message-not-sent", "1270:44487", messageNotSent),
  screen("doctor-more-menu", "1270:44656", moreMenu),
  screen("doctor-edit-patient", "1270:44862", editPatient),
  screen("doctor-edit-patient-saved", "1270:44999", editPatientSaved),
]
