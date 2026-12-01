import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import {
  PlanCutleryIcon,
  PlanPillIcon,
  PlanShieldIcon,
  PlanSparkIcon,
} from "@workspace/ui/predict/app/plans"

import { GlassPanel, PanelScene } from "./parts"

export const title = "iPhone 18 Pro - 175"

// Figma 903:3476: Plans, the active plans in the glass panel (Nutrition, GLP-1
// support, Supplement trial, Modes) with the everything menu open in the dock.
const plans = [
  { title: "Nutrition", meta: "Day 4", Icon: PlanCutleryIcon },
  { title: "GLP-1 support", meta: "Week 2", Icon: PlanPillIcon },
  { title: "Supplement trial", meta: "Running", Icon: PlanSparkIcon },
  { title: "Modes", meta: "Recovery", Icon: PlanShieldIcon },
]

export default function IPhone18Pro175Plans() {
  return (
    <PanelScene dock="menu">
      <GlassPanel title="Plans" description="Your active plans" top={151} height={465}>
        <ListGroup className="gap-[19px]">
          {plans.map(({ title: name, meta, Icon }) => (
            <ListRow
              key={name}
              leading={
                <IconTile>
                  <Icon />
                </IconTile>
              }
              title={name}
              meta={meta}
            />
          ))}
        </ListGroup>
      </GlassPanel>
    </PanelScene>
  )
}
