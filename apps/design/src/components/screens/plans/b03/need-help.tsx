import { Heart } from "lucide-react"

import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PlanPersonIcon, PlanPillIcon } from "@workspace/ui/predict/app/plans"

import { CardTitle, HomeCard, HomePage } from "./parts"

export const title = "Need help"

// Figma 1278:59436: "Need help?" with three ways to get help: I feel unwell,
// I missed a dose (both Open) and Talk to my doctor (Message Dr. Mehta).

const ROWS = [
  { icon: <Heart strokeWidth={2} />, title: "I feel unwell", description: "Record it, reach a person", meta: "Open" },
  { icon: <PlanPillIcon />, title: "I missed a dose", description: "Record it, know who to ask", meta: "Open" },
  { icon: <PlanPersonIcon />, title: "Talk to my doctor", description: "Dr. Mehta, Physician", meta: "Message" },
]

export default function NeedHelp() {
  return (
    <HomePage>
      <HomeCard aria-label="Need help?">
        <CardTitle title="Need help?" description="Three ways to get help" />
        <ListGroup className="gap-[7px]">
          {ROWS.map((row) => (
            <ListRow
              key={row.title}
              leading={<IconTile>{row.icon}</IconTile>}
              title={row.title}
              description={row.description}
              meta={row.meta}
            />
          ))}
        </ListGroup>
      </HomeCard>
    </HomePage>
  )
}
