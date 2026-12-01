import { screen, type ScreenEntry } from "../../types"
import * as allMetrics from "./1-all-metrics"
import * as onePage from "./2-one-page-for-every-measure"
import * as howSure from "./3-how-sure-are-we"
import * as compareSources from "./4-compare-sources"
import * as nightOne from "./5-night-1"
import * as stillLearning from "./6-still-learning"
import * as usualOnce from "./7-your-usual-once"
import * as aboveOne from "./8-above-usual-one-night"
import * as aboveThree from "./9-above-usual-three-nights"
import * as sleepOnePage from "./10-sleep-one-page"
import * as day from "./day"
import * as month from "./month"
import * as deviceChanged from "./device-changed"

export const screens: ScreenEntry[] = [
  screen("wearables-1-all-metrics", "1273:49552", allMetrics),
  screen("wearables-2-one-page-for-every-measure", "1273:50041", onePage),
  screen("wearables-3-how-sure-are-we", "1273:50240", howSure),
  screen("wearables-4-compare-sources", "1273:50387", compareSources),
  screen("wearables-5-night-1", "1273:50539", nightOne),
  screen("wearables-6-still-learning", "1273:50741", stillLearning),
  screen("wearables-7-your-usual-once", "1273:50886", usualOnce),
  screen("wearables-8-above-usual-one-night", "1273:51047", aboveOne),
  screen("wearables-9-above-usual-three-nights", "1273:51241", aboveThree),
  screen("wearables-10-sleep-one-page", "1273:51361", sleepOnePage),
  screen("wearables-day", "1277:51503", day),
  screen("wearables-month", "1278:51632", month),
  screen("wearables-device-changed", "1278:51757", deviceChanged),
]
