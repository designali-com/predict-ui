import { screen, type ScreenEntry } from "../../types"
import * as gapNotSynced from "./gap-not-synced"
import * as sourcesDisagree from "./sources-disagree"
import * as compareSourcesDisagree from "./compare-sources-disagree"
import * as noValue from "./no-value"
import * as proxyValue from "./proxy-value"
import * as fixIt from "./fix-it"
import * as leftOutWithUndo from "./left-out-with-undo"
import * as endOfTheList from "./1-end-of-the-list"
import * as addMore from "./2-add-more"
import * as addAReading from "./3-add-a-reading"
import * as savedWithUndo from "./4-saved-with-undo"
import * as validationError from "./validation-error"
import * as veryHighCheckTheNumber from "./very-high-check-the-number"

export const screens: ScreenEntry[] = [
  screen("wearables-gap-not-synced", "1278:51895", gapNotSynced),
  screen("wearables-sources-disagree", "1278:52019", sourcesDisagree),
  screen("wearables-compare-sources-disagree", "1278:52139", compareSourcesDisagree),
  screen("wearables-no-value", "1278:52265", noValue),
  screen("wearables-proxy-value", "1278:52388", proxyValue),
  screen("wearables-fix-it", "1278:52494", fixIt),
  screen("wearables-left-out-with-undo", "1278:52665", leftOutWithUndo),
  screen("wearables-1-end-of-the-list", "1278:52783", endOfTheList),
  screen("wearables-2-add-more", "1278:53288", addMore),
  screen("wearables-3-add-a-reading", "1278:53479", addAReading),
  screen("wearables-4-saved-with-undo", "1278:53608", savedWithUndo),
  screen("wearables-validation-error", "1278:53858", validationError),
  screen("wearables-very-high-check-the-number", "1278:53951", veryHighCheckTheNumber),
]
