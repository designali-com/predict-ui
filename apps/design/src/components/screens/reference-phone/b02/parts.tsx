// Shared parts of reference phone batch 02. The Twin frames here repeat the
// app map's (batch 1 and 2): the Twin page, its glass cards and headings, the
// system tabs and rows, the marker list, the stats card and the score ring.
// They are imported read-only from there, along with the Plans panel and the
// dock with the everything menu open (batch 3) and the set-up fields (batch 6).

export {
  CardHead,
  HeartSystemCard,
  LEVEL_COLORS,
  LevelDot,
  MarkerList,
  Stat,
  StatsCard,
  SystemTabs,
  TwinCard,
  TwinPage,
  type Marker,
} from "../../app-map/b01/parts"
export { ScoreRing } from "../../app-map/b02/parts"
export { FactCard, GlassPanel, GoodToKnow, MenuDock, PanelScene } from "../../app-map/b03/parts"
export { SetupDate, SetupSelect, SetupStepper } from "../../app-map/b06/parts"
