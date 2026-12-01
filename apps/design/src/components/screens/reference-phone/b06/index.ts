import { screen, type ScreenEntry } from "../../types"
import * as quickLogBarcode from "./quick-log-barcode"
import * as iphone198 from "./iphone-18-pro-198-2"
import * as iphone199 from "./iphone-18-pro-199-2"
import * as iphone200 from "./iphone-18-pro-200-2"
import * as iphone201 from "./iphone-18-pro-201-2"
import * as iphone202 from "./iphone-18-pro-202-2"
import * as iphone203 from "./iphone-18-pro-203-2"
import * as iphone204 from "./iphone-18-pro-204-2"
import * as voiceSettings from "./ai-voice-tablet-voice-settings"
import * as aiHome from "./ai-voice-tablet-ai-home"
import * as askCard from "./ai-voice-tablet-ask-card"
import * as sources from "./ai-voice-tablet-sources"
import * as reportScan from "./quick-log-report-scan"
import * as medicines from "./quick-log-medicines"

export const screens: ScreenEntry[] = [
  screen("reference-phone-quick-log-barcode", "903:5285", quickLogBarcode),
  screen("reference-phone-iphone-18-pro-198-2", "906:25525", iphone198),
  screen("reference-phone-iphone-18-pro-199-2", "927:978", iphone199),
  screen("reference-phone-iphone-18-pro-200-2", "927:1060", iphone200),
  screen("reference-phone-iphone-18-pro-201-2", "927:1254", iphone201),
  screen("reference-phone-iphone-18-pro-202-2", "927:1336", iphone202),
  screen("reference-phone-iphone-18-pro-203-2", "927:1502", iphone203),
  screen("reference-phone-iphone-18-pro-204-2", "927:1592", iphone204),
  screen("reference-phone-ai-voice-tablet-voice-settings", "903:5097", voiceSettings),
  screen("reference-phone-ai-voice-tablet-ai-home", "903:4959", aiHome),
  screen("reference-phone-ai-voice-tablet-ask-card", "903:4994", askCard),
  screen("reference-phone-ai-voice-tablet-sources", "903:5015", sources),
  screen("reference-phone-quick-log-report-scan", "903:5297", reportScan),
  screen("reference-phone-quick-log-medicines", "903:5309", medicines),
]
