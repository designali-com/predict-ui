import { HeartIcon, PillIcon, UserIcon } from "lucide-react"

import { IconTile, ListGroup, ListRow } from "@workspace/ui/predict/app"

import { CardHead, TwinCard, TwinPage } from "../b01/parts"

export const title = "GLP-1 need help"

// Figma 915:12685: the GLP-1 plan's help card on the Twin page. "Need help?",
// common questions: I feel nauseous (Tips), I missed a dose (Steps), Talk to
// my doctor (Message).
const ROWS = [
  { icon: <HeartIcon />, title: "I feel nauseous", meta: "Tips" },
  { icon: <PillIcon />, title: "I missed a dose", meta: "Steps" },
  { icon: <UserIcon />, title: "Talk to my doctor", meta: "Message" },
]

export default function Glp1NeedHelp() {
  return (
    <TwinPage header="back" contentClassName="pt-10">
      <TwinCard className="h-[326px] justify-between gap-0 px-[23px]">
        <CardHead title="Need help?" detail="Common questions." open="Open help" />
        <ListGroup className="gap-[7px]">
          {ROWS.map((row) => (
            <ListRow key={row.title} leading={<IconTile>{row.icon}</IconTile>} title={row.title} meta={row.meta} />
          ))}
        </ListGroup>
      </TwinCard>
    </TwinPage>
  )
}
