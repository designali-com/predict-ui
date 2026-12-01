// Shared parts of reference phone batch 08: the plain "white" reference pages
// (status bar, back tile, 30px title and lead, lavender cards 16px apart over
// the violet band, the five-tab dock) and the centred prompt (120px lavender
// disc, 28px title, its line, the violet action and the lavender one). The app
// map already builds these frames (app-map b05 / b10 / b11), so their parts are
// imported read-only from there.

export { GoodToKnow, LavenderCard, MeasureList, type MeasureRow } from "../../app-map/b01/parts"
export { Hairline, ScoreCard, SummaryCard, SwitchRow } from "../../app-map/b05/parts"
export { PromptPage } from "../../app-map/b10/parts"
export {
  CentredState,
  SoftAction,
  StatusChip,
  WhiteField,
  WhitePage,
  type DockTab,
} from "../../app-map/b11/parts"
