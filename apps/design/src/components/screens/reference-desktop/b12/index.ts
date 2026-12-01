import { desktopScreen, type ScreenEntry } from "../../types"
import * as predictWhiteVariantAlignment from "./predict-white-variant-alignment"
import * as predictWhiteVariantVessels from "./predict-white-variant-vessels"
import * as wearableSharedStateNoValue from "./wearable-shared-state-no-value"
import * as wearableSharedStateYoungBaseline from "./wearable-shared-state-young-baseline"
import * as wearableSharedStateProxyValue from "./wearable-shared-state-proxy-value"
import * as wearableSharedSheetSourceComparison from "./wearable-shared-sheet-source-comparison"
import * as wearableHeartHeartOverview from "./wearable-heart-heart-overview"
import * as wearableHeartRestingHeartRate from "./wearable-heart-resting-heart-rate"
import * as wearableBloodPressureBloodPressureOverview from "./wearable-blood-pressure-blood-pressure-overview"
import * as wearableBloodPressureSystolicAndDiastolic from "./wearable-blood-pressure-systolic-and-diastolic"
import * as wearableHrvHrvOverview from "./wearable-hrv-hrv-overview"
import * as wearableHrvSdnn from "./wearable-hrv-sdnn"
import * as wearableSharedSheetDeviceSwitchOrGap from "./wearable-shared-sheet-device-switch-or-gap"
import * as wearableSharedSheetFixIt from "./wearable-shared-sheet-fix-it"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-predict-white-variant-alignment", "903:17048", predictWhiteVariantAlignment),
  desktopScreen("reference-desktop-predict-white-variant-vessels", "903:17116", predictWhiteVariantVessels),
  desktopScreen("reference-desktop-wearable-shared-state-no-value", "903:21750", wearableSharedStateNoValue),
  desktopScreen("reference-desktop-wearable-shared-state-young-baseline", "903:21795", wearableSharedStateYoungBaseline),
  desktopScreen("reference-desktop-wearable-shared-state-proxy-value", "903:21840", wearableSharedStateProxyValue),
  desktopScreen("reference-desktop-wearable-shared-sheet-source-comparison", "903:21885", wearableSharedSheetSourceComparison),
  desktopScreen("reference-desktop-wearable-heart-heart-overview", "903:17993", wearableHeartHeartOverview),
  desktopScreen("reference-desktop-wearable-heart-resting-heart-rate", "903:18064", wearableHeartRestingHeartRate),
  desktopScreen("reference-desktop-wearable-blood-pressure-blood-pressure-overview", "903:20146", wearableBloodPressureBloodPressureOverview),
  desktopScreen("reference-desktop-wearable-blood-pressure-systolic-and-diastolic", "903:20207", wearableBloodPressureSystolicAndDiastolic),
  desktopScreen("reference-desktop-wearable-hrv-hrv-overview", "903:18263", wearableHrvHrvOverview),
  desktopScreen("reference-desktop-wearable-hrv-sdnn", "903:18334", wearableHrvSdnn),
  desktopScreen("reference-desktop-wearable-shared-sheet-device-switch-or-gap", "903:21932", wearableSharedSheetDeviceSwitchOrGap),
  desktopScreen("reference-desktop-wearable-shared-sheet-fix-it", "903:21979", wearableSharedSheetFixIt),
]
