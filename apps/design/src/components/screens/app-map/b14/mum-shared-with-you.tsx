import { Gauge, Heart, Moon } from "lucide-react"

import { IconTile, ListGroup, ListRow } from "@workspace/ui/predict/app"

import { FamilyCard, FamilyPage } from "./parts"

export const title = "Mum: shared with you"

// Figma 917:1169: what Mum shares with you, on Twin: score 74, sleep 6.8 h,
// heart rate 66 bpm, each opening its page.
const ROWS = [
  { title: "Score", meta: "74", Icon: Gauge },
  { title: "Sleep", meta: "6.8 h", Icon: Moon },
  { title: "Heart rate", meta: "66 bpm", Icon: Heart },
]

export default function MumSharedWithYou() {
  return (
    <FamilyPage>
      <FamilyCard title="Mum" detail="Shared with you" className="gap-[21px]">
        <ListGroup className="-mx-[7px] gap-[21px]">
          {ROWS.map(({ title, meta, Icon }) => (
            <ListRow
              key={title}
              leading={
                <IconTile>
                  <Icon strokeWidth={2} />
                </IconTile>
              }
              title={title}
              meta={meta}
            />
          ))}
        </ListGroup>
      </FamilyCard>
    </FamilyPage>
  )
}
