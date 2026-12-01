import { screen, type ScreenEntry } from "../../types"
import * as predictWhiteVariantBanner from "./predict-white-variant-banner"
import * as predictWhiteVariantBento from "./predict-white-variant-bento"
import * as predictWhiteVariantRanked from "./predict-white-variant-ranked"
import * as whiteFirstRunWhatPredictReads from "./white-first-run-what-predict-reads"
import * as whiteFirstRunSync from "./white-first-run-sync"
import * as whiteFirstRunHome from "./white-first-run-home"
import * as whiteFirstRunReport from "./white-first-run-report"
import * as whiteFirstRunResult from "./white-first-run-result"
import * as wearableTemperatureTemperatureOverview from "./wearable-temperature-temperature-overview"
import * as wearableTemperatureWristTemperatureDeviation from "./wearable-temperature-wrist-temperature-deviation"
import * as wearableTemperatureSkinTemperatureDeviation from "./wearable-temperature-skin-temperature-deviation"
import * as wearableTemperatureBodyTemperatureMouthArmp from "./wearable-temperature-body-temperature-mouth-armp"
import * as wearableTemperatureAddTemperatureReading from "./wearable-temperature-add-temperature-reading"

export const screens: ScreenEntry[] = [
  screen("reference-phone-predict-white-variant-banner", "903:6274", predictWhiteVariantBanner),
  screen("reference-phone-predict-white-variant-bento", "903:6309", predictWhiteVariantBento),
  screen("reference-phone-predict-white-variant-ranked", "903:6344", predictWhiteVariantRanked),
  screen("reference-phone-white-first-run-what-predict-reads", "903:6577", whiteFirstRunWhatPredictReads),
  screen("reference-phone-white-first-run-sync", "903:6609", whiteFirstRunSync),
  screen("reference-phone-white-first-run-home", "903:6628", whiteFirstRunHome),
  screen("reference-phone-white-first-run-report", "903:6663", whiteFirstRunReport),
  screen("reference-phone-white-first-run-result", "903:6685", whiteFirstRunResult),
  screen("reference-phone-wearable-temperature-temperature-overview", "903:7266", wearableTemperatureTemperatureOverview),
  screen("reference-phone-wearable-temperature-wrist-temperature-deviation", "903:7307", wearableTemperatureWristTemperatureDeviation),
  screen("reference-phone-wearable-temperature-skin-temperature-deviation", "903:7342", wearableTemperatureSkinTemperatureDeviation),
  screen("reference-phone-wearable-temperature-body-temperature-mouth-armp", "903:7377", wearableTemperatureBodyTemperatureMouthArmp),
  screen("reference-phone-wearable-temperature-add-temperature-reading", "903:7436", wearableTemperatureAddTemperatureReading),
]
