import { CalendarDaysIcon, CircleXIcon, MessageSquareIcon } from "lucide-react"

import { ConfirmationHero, ConfirmationText } from "@workspace/ui/predict/app/confirmation"
import { ClockIcon } from "@workspace/ui/predict/app/icons"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CareCard, CareScene } from "./parts"

export const title = "4 Booked"

// Figma 1281:61258: You are booked with Dr. Mehta on Thu, 3 Dec, with Prepare for the visit, and calendar, join, move and cancel below.
export default function Booked() {
  return (
    <CareScene>
      <div className="absolute top-[186px] left-1/2 flex w-[314px] -translate-x-1/2 flex-col items-center gap-3.5 px-2.5 pt-2.5 pb-6">
        <ConfirmationHero icon="M" eyebrow="You are booked" title="Thu, 3 Dec, 10:30 am">
          <ConfirmationText className="w-[340px] max-w-none">
            With Dr. Mehta, Physician, Mehta Health
            <br />
            Video visit. Reg. no. 000000
            <br />
            Read your 12 Nov report, 25 Nov
          </ConfirmationText>
        </ConfirmationHero>
        <PredictButton className="w-[290px]">Prepare for the visit</PredictButton>
        <PredictButton variant="accent" className="w-[290px] text-base">
          Done
        </PredictButton>
      </div>
      <CareCard className="top-[655px]">
        <ListGroup className="w-full gap-[19px]">
          <ListRow
            className="py-1"
            leading={
              <IconTile>
                <CalendarDaysIcon strokeWidth={1.5} />
              </IconTile>
            }
            title="Add to calendar"
          />
          <ListRow
            className="py-1"
            leading={
              <IconTile>
                <MessageSquareIcon strokeWidth={1.5} />
              </IconTile>
            }
            title="Join on the day"
            meta="Not yet"
          />
          <ListRow
            className="py-1"
            leading={
              <IconTile>
                <ClockIcon />
              </IconTile>
            }
            title="Move this visit"
          />
          <ListRow
            className="py-1 [&>span>span:first-child]:text-danger"
            leading={
              <IconTile>
                <CircleXIcon strokeWidth={1.5} />
              </IconTile>
            }
            title="Cancel visit"
          />
        </ListGroup>
      </CareCard>
    </CareScene>
  )
}
