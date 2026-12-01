import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

import { SoftAction, YouCard, YouPage } from "./parts"

export const title = "Access log"

// Figma 1282:65409: Access log: who opened your data in the last 7 days, and "I do not recognise this".

const ENTRIES = [
  { initial: "M", name: "Dr. Mehta", what: "Opened your 12 Nov report", when: "25 Nov" },
  { initial: "R", name: "Dr. Rao", what: "Opened your nutrition plan", when: "Mon" },
]

export default function AccessLog() {
  return (
    <YouPage>
      <YouCard title="Access log" description="Who saw your data, last 7 days">
        <ListGroup aria-label="Who saw your data" className="gap-3">
          {ENTRIES.map(({ initial, name, what, when }) => (
            <ListRow
              key={name}
              static
              title={name}
              description={what}
              meta={when}
              leading={<IconTile aria-hidden>{initial}</IconTile>}
            />
          ))}
        </ListGroup>
        <SoftAction className="w-[290px]">I do not recognise this</SoftAction>
        <p className="w-[290px] text-center text-[13px] leading-[1.25] text-subtle">
          Tells your clinic and the grievance contact.
        </p>
      </YouCard>
    </YouPage>
  )
}
