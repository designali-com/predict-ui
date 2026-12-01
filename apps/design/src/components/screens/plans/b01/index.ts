import { screen, type ScreenEntry } from "../../types"
import * as plansHome from "./1-plans-home-from-see-all"
import * as nutritionToday from "./2-nutrition-today"
import * as foodCard from "./3-food-card"
import * as lunchSaved from "./4-lunch-saved"
import * as planWeekEnds from "./5-the-plan-week-ends"
import * as savedInOneTap from "./saved-in-one-tap"
import * as allDoneForToday from "./all-done-for-today"
import * as openingPlans from "./opening-plans"
import * as proteinGoalWaits from "./protein-goal-waits-clinician"
import * as addAPlan from "./add-a-plan"
import * as setUpNutrition from "./set-up-nutrition"
import * as setUpYourTrial from "./set-up-your-trial"
import * as startGlp1Support from "./start-glp-1-support"

export const screens: ScreenEntry[] = [
  screen("plans-1-plans-home-from-see-all", "1278:55483", plansHome),
  screen("plans-2-nutrition-today", "1278:55690", nutritionToday),
  screen("plans-3-food-card", "1278:55844", foodCard),
  screen("plans-4-lunch-saved", "1278:55959", lunchSaved),
  screen("plans-5-the-plan-week-ends", "1278:56046", planWeekEnds),
  screen("plans-saved-in-one-tap", "1278:56163", savedInOneTap),
  screen("plans-all-done-for-today", "1278:56294", allDoneForToday),
  screen("plans-opening-plans", "1278:56434", openingPlans),
  screen("plans-protein-goal-waits-clinician", "1278:56921", proteinGoalWaits),
  screen("plans-add-a-plan", "1278:57085", addAPlan),
  screen("plans-set-up-nutrition", "1278:57276", setUpNutrition),
  screen("plans-set-up-your-trial", "1278:57467", setUpYourTrial),
  screen("plans-start-glp-1-support", "1278:57566", startGlp1Support),
]
