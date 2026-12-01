import { HeartIcon, PillIcon, UserIcon } from "lucide-react"

import { IconTile, ListGroup, ListRow } from "@workspace/ui/predict/app"

import { GlassPanel, PanelScene } from "./parts"

export const title = "iPhone 18 Pro - 180"

// Figma 903:3976: the GLP-1 plan's help panel. "Need help?", common
// questions: I feel nauseous (Tips), I missed a dose (Steps), Talk to my
// doctor (Message), with the everything menu open in the dock.
const ROWS = [
  { icon: <HeartIcon />, title: "I feel nauseous", meta: "Tips" },
  { icon: <PillIcon />, title: "I missed a dose", meta: "Steps" },
  { icon: <UserIcon />, title: "Talk to my doctor", meta: "Message" },
]

export default function IPhone18Pro180() {
  return (
    <PanelScene dock="menu">
      <GlassPanel title="Need help?" description="Common questions." top={151} height={326} spread>
        <ListGroup className="gap-[7px]">
          {ROWS.map((row) => (
            <ListRow key={row.title} leading={<IconTile>{row.icon}</IconTile>} title={row.title} meta={row.meta} />
          ))}
        </ListGroup>
      </GlassPanel>
    </PanelScene>
  )
}
