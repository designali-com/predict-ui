import { desktopScreen, type ScreenEntry } from "../../types"
import * as predictWhiteVariantFormDots from "./predict-white-variant-form-dots"
import * as predictWhiteVariantBanner from "./predict-white-variant-banner"
import * as quickLogMore from "./quick-log-more"
import * as quickLogClarify from "./quick-log-clarify"
import * as breathingOverview from "./wearable-breathing-and-oxygen-breathing-and-oxyg"
import * as respiratoryRate from "./wearable-breathing-and-oxygen-respiratory-rate"
import * as predictWhiteVariantBento from "./predict-white-variant-bento"
import * as predictWhiteVariantRanked from "./predict-white-variant-ranked"
import * as allMeasuresList from "./wearable-shared-all-measures-list"
import * as sourcesConflict from "./wearable-shared-state-sources-conflict"
import * as quickLogUrgent from "./quick-log-urgent"
import * as quickLogFirstRun from "./quick-log-first-run"
import * as overnightSpo2 from "./wearable-breathing-and-oxygen-overnight-spo2"
import * as spotSpo2 from "./wearable-breathing-and-oxygen-spot-spo2"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-predict-white-variant-form-dots", "903:16776", predictWhiteVariantFormDots),
  desktopScreen("reference-desktop-predict-white-variant-banner", "903:16844", predictWhiteVariantBanner),
  desktopScreen("reference-desktop-quick-log-more", "903:15711", quickLogMore),
  desktopScreen("reference-desktop-quick-log-clarify", "903:15790", quickLogClarify),
  desktopScreen(
    "reference-desktop-wearable-breathing-and-oxygen-breathing-and-oxyg",
    "903:18533",
    breathingOverview
  ),
  desktopScreen("reference-desktop-wearable-breathing-and-oxygen-respiratory-rate", "903:18604", respiratoryRate),
  desktopScreen("reference-desktop-predict-white-variant-bento", "903:16912", predictWhiteVariantBento),
  desktopScreen("reference-desktop-predict-white-variant-ranked", "903:16980", predictWhiteVariantRanked),
  desktopScreen("reference-desktop-wearable-shared-all-measures-list", "903:21615", allMeasuresList),
  desktopScreen("reference-desktop-wearable-shared-state-sources-conflict", "903:21704", sourcesConflict),
  desktopScreen("reference-desktop-quick-log-urgent", "903:15843", quickLogUrgent),
  desktopScreen("reference-desktop-quick-log-first-run", "903:15889", quickLogFirstRun),
  desktopScreen("reference-desktop-wearable-breathing-and-oxygen-overnight-spo2", "903:18669", overnightSpo2),
  desktopScreen("reference-desktop-wearable-breathing-and-oxygen-spot-spo2", "903:18734", spotSpo2),
]
