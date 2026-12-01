import { screen, type ScreenEntry } from "../../types"
import * as draftChanged from "./draft-changed-by-someone-else"
import * as firstDayOnToday2 from "./proposed-onboarding-5-first-day-on-today-2"
import * as recordADrugAllergy from "./record-a-drug-allergy"
import * as exerciseProgramme from "./exercise-programme"
import * as chooseAnExercise from "./choose-an-exercise"
import * as exerciseDose from "./exercise-dose"
import * as exerciseDraft from "./exercise-draft"
import * as exerciseIssued from "./exercise-issued"
import * as nutritionPlan from "./nutrition-plan"
import * as dietType from "./diet-type"
import * as targets from "./targets"
import * as meals from "./meals"
import * as checkAndApprove from "./check-and-approve"
import * as nutritionApproved from "./nutrition-approved"

export const screens: ScreenEntry[] = [
  screen("doctor-draft-changed-by-someone-else", "1270:47831", draftChanged),
  screen("doctor-proposed-onboarding-5-first-day-on-today-2", "1270:48028", firstDayOnToday2),
  screen("doctor-record-a-drug-allergy", "1270:48125", recordADrugAllergy),
  screen("doctor-exercise-programme", "1270:48244", exerciseProgramme),
  screen("doctor-choose-an-exercise", "1270:48349", chooseAnExercise),
  screen("doctor-exercise-dose", "1270:48470", exerciseDose),
  screen("doctor-exercise-draft", "1270:48595", exerciseDraft),
  screen("doctor-exercise-issued", "1270:48757", exerciseIssued),
  screen("doctor-nutrition-plan", "1270:48827", nutritionPlan),
  screen("doctor-diet-type", "1270:48917", dietType),
  screen("doctor-targets", "1270:49022", targets),
  screen("doctor-meals", "1270:49146", meals),
  screen("doctor-check-and-approve", "1270:49309", checkAndApprove),
  screen("doctor-nutrition-approved", "1270:49457", nutritionApproved),
]
