import { screen, type ScreenEntry } from "../../types"
import * as splashLogoNoText from "./splash-logo-no-text"
import * as startWelcome from "./start-welcome"
import * as phoneNumberEntry from "./phone-number-entry"
import * as twinHomeBiologicalAgeDial from "./twin-home-biological-age-dial"
import * as iphone18Pro171 from "./iphone-18-pro-171"
import * as heartAndVesselsMarkers from "./heart-and-vessels-markers"
import * as markerDetailVitaminD from "./marker-detail-vitamin-d"
import * as allMarkersList from "./all-markers-list"
import * as allMeasuresList from "./all-measures-list"
import * as bloodPressureOverview from "./blood-pressure-overview"
import * as systolicAndDiastolic from "./systolic-and-diastolic"
import * as biologicalAgeDetail from "./biological-age-detail"
import * as addBloodPressureReading from "./add-blood-pressure-reading"

export const screens: ScreenEntry[] = [
  screen("app-map-splash-logo-no-text", "915:2474", splashLogoNoText),
  screen("app-map-start-welcome", "915:2488", startWelcome),
  screen("app-map-phone-number-entry", "915:2524", phoneNumberEntry),
  screen("app-map-twin-home-biological-age-dial", "915:10435", twinHomeBiologicalAgeDial),
  screen("app-map-iphone-18-pro-171", "915:10557", iphone18Pro171),
  screen("app-map-heart-and-vessels-markers", "915:10651", heartAndVesselsMarkers),
  screen("app-map-marker-detail-vitamin-d", "915:10751", markerDetailVitaminD),
  screen("app-map-all-markers-list", "915:10861", allMarkersList),
  screen("app-map-all-measures-list", "915:7160", allMeasuresList),
  screen("app-map-blood-pressure-overview", "915:5816", bloodPressureOverview),
  screen("app-map-systolic-and-diastolic", "915:5852", systolicAndDiastolic),
  screen("app-map-biological-age-detail", "915:11003", biologicalAgeDetail),
  screen("app-map-add-blood-pressure-reading", "915:5898", addBloodPressureReading),
]
