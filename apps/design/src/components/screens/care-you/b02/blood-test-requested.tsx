import { ClockIcon, FileTextIcon, Trash2Icon } from "lucide-react"

import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

import { CareCard, CareConfirmation, CarePage } from "./parts"

export const title = "Blood test: requested"

// Figma 1282:62984: collection requested for Thu, 26 Nov, Done and My bookings, then fasting, change and cancel rows running under the dock.
export default function BloodTestRequested() {
  return (
    <CarePage>
      <CareConfirmation
        top={184}
        icon={<ClockIcon strokeWidth={1.5} />}
        title="Collection requested"
        text={
          <>
            Thu, 26 Nov, 7:00 to 9:00 am.
            <br />
            Your clinic confirms the time.
          </>
        }
        primary="Done"
        secondary="My bookings"
      />
      <CareCard top={590} className="z-0">
        <ListGroup className="w-full gap-[19px]">
          <ListRow
            static
            className="py-2"
            leading={
              <IconTile>
                <FileTextIcon strokeWidth={1.5} />
              </IconTile>
            }
            title="Fast from 10 pm"
            meta="Wed"
          />
          <ListRow
            className="py-2"
            leading={
              <IconTile>
                <ClockIcon strokeWidth={1.5} />
              </IconTile>
            }
            title="Change time or address"
          />
          <ListRow
            className="py-2"
            leading={
              <IconTile>
                <Trash2Icon strokeWidth={1.5} />
              </IconTile>
            }
            title="Cancel order"
          />
        </ListGroup>
      </CareCard>
    </CarePage>
  )
}
