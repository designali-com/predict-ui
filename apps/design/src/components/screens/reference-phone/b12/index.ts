import { screen, type ScreenEntry } from "../../types"
import * as predictWhiteVariantAlignment from "./predict-white-variant-alignment"
import * as predictWhiteVariantVessels from "./predict-white-variant-vessels"
import * as wearableHeartHeartOverview from "./wearable-heart-heart-overview"
import * as wearableHeartRestingHeartRate from "./wearable-heart-resting-heart-rate"
import * as wearableHeartWalkingAverageHeartRate from "./wearable-heart-walking-average-heart-rate"
import * as wearableHeartHourlyHeartRateMeanMinMax from "./wearable-heart-hourly-heart-rate-mean-min-max"
import * as wearableBreathingAndOxygenOverview from "./wearable-breathing-and-oxygen-breathing-and-oxyg"
import * as wearableBreathingAndOxygenRespiratoryRate from "./wearable-breathing-and-oxygen-respiratory-rate"
import * as wearableBreathingAndOxygenOvernightSpo2 from "./wearable-breathing-and-oxygen-overnight-spo2"
import * as wearableBreathingAndOxygenSpotSpo2 from "./wearable-breathing-and-oxygen-spot-spo2"
import * as wearableGlucoseGlucoseOverview from "./wearable-glucose-glucose-overview"
import * as wearableGlucoseGeneralGlucose from "./wearable-glucose-general-glucose"
import * as wearableGlucoseMeterCgmOrLabGlucose from "./wearable-glucose-meter-cgm-or-lab-glucose-fastin"
import * as wearableGlucoseFastingGlucose from "./wearable-glucose-fasting-glucose"

export const screens: ScreenEntry[] = [
  screen("reference-phone-predict-white-variant-alignment", "903:6379", predictWhiteVariantAlignment),
  screen("reference-phone-predict-white-variant-vessels", "903:6414", predictWhiteVariantVessels),
  screen("reference-phone-wearable-heart-heart-overview", "903:6816", wearableHeartHeartOverview),
  screen("reference-phone-wearable-heart-resting-heart-rate", "903:6857", wearableHeartRestingHeartRate),
  screen("reference-phone-wearable-heart-walking-average-heart-rate", "903:6892", wearableHeartWalkingAverageHeartRate),
  screen("reference-phone-wearable-heart-hourly-heart-rate-mean-min-max", "903:6927", wearableHeartHourlyHeartRateMeanMinMax),
  screen("reference-phone-wearable-breathing-and-oxygen-breathing-and-oxyg", "903:7116", wearableBreathingAndOxygenOverview),
  screen("reference-phone-wearable-breathing-and-oxygen-respiratory-rate", "903:7157", wearableBreathingAndOxygenRespiratoryRate),
  screen("reference-phone-wearable-breathing-and-oxygen-overnight-spo2", "903:7192", wearableBreathingAndOxygenOvernightSpo2),
  screen("reference-phone-wearable-breathing-and-oxygen-spot-spo2", "903:7227", wearableBreathingAndOxygenSpotSpo2),
  screen("reference-phone-wearable-glucose-glucose-overview", "903:8104", wearableGlucoseGlucoseOverview),
  screen("reference-phone-wearable-glucose-general-glucose", "903:8145", wearableGlucoseGeneralGlucose),
  screen("reference-phone-wearable-glucose-meter-cgm-or-lab-glucose-fastin", "903:8180", wearableGlucoseMeterCgmOrLabGlucose),
  screen("reference-phone-wearable-glucose-fasting-glucose", "903:8230", wearableGlucoseFastingGlucose),
]
