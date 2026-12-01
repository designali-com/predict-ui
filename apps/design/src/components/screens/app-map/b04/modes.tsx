import { Activity, CalendarDays, Heart, Shield } from "lucide-react"
import { IconTile, ListGroup, ListRow } from "@workspace/ui/predict/app"

import { CardHead, TwinCard, TwinPage } from "../b01/parts"

export const title = "Modes"

// Figma 915:12984: the Modes card on Twin: Standard is on; Recovery, Travel and
// Training are off. Each row opens its mode.

const MODES = [
  { name: "Standard", state: "On", icon: <Shield /> },
  { name: "Recovery", state: "Off", icon: <Heart /> },
  { name: "Travel", state: "Off", icon: <CalendarDays /> },
  { name: "Training", state: "Off", icon: <Activity /> },
]

export default function Modes() {
  return (
    <TwinPage header="back" contentClassName="pt-10">
      <TwinCard className="gap-5 px-[23px]">
        <CardHead title="Modes" detail="Pick how Predict coaches you" open="Open modes" />
        <ListGroup className="gap-[3px]">
          {MODES.map((mode) => (
            <ListRow
              key={mode.name}
              leading={<IconTile>{mode.icon}</IconTile>}
              title={mode.name}
              meta={mode.state}
            />
          ))}
        </ListGroup>
      </TwinCard>
    </TwinPage>
  )
}
