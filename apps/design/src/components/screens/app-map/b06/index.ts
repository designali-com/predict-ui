import { screen, type ScreenEntry } from "../../types"
import * as setUpNutritionPlan from "./set-up-nutrition-plan"
import * as setUpGlp1Support from "./set-up-glp-1-support"
import * as setUpSupplementTrial from "./set-up-supplement-trial"
import * as iphone18Pro189 from "./iphone-18-pro-189"
import * as hrvOverview from "./hrv-overview"
import * as sdnn from "./sdnn"
import * as overnightRmssd from "./overnight-rmssd"
import * as spotRmssd from "./spot-rmssd"
import * as homeStillAtTheLab from "./home-still-at-the-lab"
import * as connectAWearableWhite from "./connect-a-wearable-white"
import * as homeNotSynced from "./home-not-synced"
import * as variantAFormLine from "./variant-a-form-line"
import * as variantBFormDots from "./variant-b-form-dots"
import * as variantCFormBanner from "./variant-c-form-banner"

export const screens: ScreenEntry[] = [
  screen("app-map-set-up-nutrition-plan", "915:12385", setUpNutritionPlan),
  screen("app-map-set-up-glp-1-support", "915:12532", setUpGlp1Support),
  screen("app-map-set-up-supplement-trial", "915:12773", setUpSupplementTrial),
  screen("app-map-iphone-18-pro-189", "915:13077", iphone18Pro189),
  screen("app-map-hrv-overview", "915:2287", hrvOverview),
  screen("app-map-sdnn", "915:2333", sdnn),
  screen("app-map-overnight-rmssd", "915:2373", overnightRmssd),
  screen("app-map-spot-rmssd", "915:2413", spotRmssd),
  screen("app-map-home-still-at-the-lab", "915:5162", homeStillAtTheLab),
  screen("app-map-connect-a-wearable-white", "915:5192", connectAWearableWhite),
  screen("app-map-home-not-synced", "915:5423", homeNotSynced),
  screen("app-map-variant-a-form-line", "915:5455", variantAFormLine),
  screen("app-map-variant-b-form-dots", "915:5494", variantBFormDots),
  screen("app-map-variant-c-form-banner", "915:5533", variantCFormBanner),
]
