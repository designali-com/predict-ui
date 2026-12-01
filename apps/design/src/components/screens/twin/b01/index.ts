import { screen, type ScreenEntry } from "../../types"
import * as twinHome from "./1-twin-home"
import * as scanOrPickAFile from "./2-scan-or-pick-a-file"
import * as reviewAndConfirm from "./3-review-and-confirm"
import * as yourReport from "./4-your-report-what-changed"
import * as marker from "./5-marker"
import * as retestCompare from "./6-retest-compare"
import * as proposedScanOrPick from "./proposed-twin-2-scan-or-pick-a-file"
import * as systemsList from "./systems-list"
import * as readingYourReport from "./reading-your-report"
import * as fixTheUnit from "./fix-the-unit"
import * as allMarkers from "./all-markers"
import * as severeResult from "./severe-result-assumed"
import * as compareOtherWay from "./compare-moved-the-other-way"

export const screens: ScreenEntry[] = [
  screen("twin-1-twin-home", "955:1024", twinHome),
  screen("twin-2-scan-or-pick-a-file", "955:1145", scanOrPickAFile),
  screen("twin-3-review-and-confirm", "955:1163", reviewAndConfirm),
  screen("twin-4-your-report-what-changed", "1211:9827", yourReport),
  screen("twin-5-marker", "1211:9959", marker),
  screen("twin-6-retest-compare", "1211:10077", retestCompare),
  screen("twin-proposed-twin-2-scan-or-pick-a-file", "1209:9665", proposedScanOrPick),
  screen("twin-systems-list", "1211:10186", systemsList),
  screen("twin-reading-your-report", "1211:10330", readingYourReport),
  screen("twin-fix-the-unit", "1211:10366", fixTheUnit),
  screen("twin-all-markers", "1211:10531", allMarkers),
  screen("twin-severe-result-assumed", "1211:10697", severeResult),
  screen("twin-compare-moved-the-other-way", "1211:10942", compareOtherWay),
]
