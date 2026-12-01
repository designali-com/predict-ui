import { screen, type ScreenEntry } from "../../types"
import * as variantDFormBento from "./variant-d-form-bento"
import * as variantEFormRanked from "./variant-e-form-ranked"
import * as variantFFormAlignment from "./variant-f-form-alignment"
import * as variantGFormVessels from "./variant-g-form-vessels"
import * as homeScaleOverview from "./home-scale-overview"
import * as bodyFat from "./body-fat"
import * as quickLogToday from "./quick-log-today"
import * as moreWaysToLog from "./more-ways-to-log"
import * as quickLogChat from "./quick-log-chat"
import * as typeYourEntry from "./type-your-entry"
import * as quickLogParsedEntry from "./quick-log-parsed-entry"
import * as receiptSaved from "./receipt-saved"
import * as whatPredictReadsPermissions2 from "./what-predict-reads-permissions-2"
import * as breathingAndOxygenOverview from "./breathing-and-oxygen-overview"

export const screens: ScreenEntry[] = [
  screen("app-map-variant-d-form-bento", "915:5572", variantDFormBento),
  screen("app-map-variant-e-form-ranked", "915:5611", variantEFormRanked),
  screen("app-map-variant-f-form-alignment", "915:5650", variantFFormAlignment),
  screen("app-map-variant-g-form-vessels", "915:5689", variantGFormVessels),
  screen("app-map-home-scale-overview", "915:6974", homeScaleOverview),
  screen("app-map-body-fat", "915:7020", bodyFat),
  screen("app-map-quick-log-today", "915:826", quickLogToday),
  screen("app-map-more-ways-to-log", "915:887", moreWaysToLog),
  screen("app-map-quick-log-chat", "915:939", quickLogChat),
  screen("app-map-type-your-entry", "915:979", typeYourEntry),
  screen("app-map-quick-log-parsed-entry", "915:1000", quickLogParsedEntry),
  screen("app-map-receipt-saved", "915:1037", receiptSaved),
  screen("app-map-what-predict-reads-permissions-2", "915:5236", whatPredictReadsPermissions2),
  screen("app-map-breathing-and-oxygen-overview", "915:2888", breathingAndOxygenOverview),
]
