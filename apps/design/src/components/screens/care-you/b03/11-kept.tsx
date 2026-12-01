import { CardHeading } from "@workspace/ui/predict/app/care"
import { BloodTestIcon, ClockIcon } from "@workspace/ui/predict/app/icons"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CareCard, CarePage } from "./parts"

export const title = "11 Kept"

// Figma 1282:64265: back on Care after keeping the account. The Care team card
// (Dr. Mehta, Dr. Rao, Blood test, My bookings, Book a visit) and the toast
// "Account kept. Sharing and sync are back."
export default function Kept() {
  return (
    <CarePage>
      <CareCard top={153} aria-label="Care team">
        <CardHeading title="Care team" description="Your doctors. Tap one to message." className="ps-0" />
        <ListGroup className="w-full">
          <ListRow
            leading={<IconTile>M</IconTile>}
            title="Dr. Mehta"
            description={["Physician, Mehta Health", "Reg. no. 000000", "Read your 12 Nov report, 25 Nov"]}
          />
          <ListRow leading={<IconTile>R</IconTile>} title="Dr. Rao" description="Nutrition, Mehta Health" />
          <ListRow leading={<IconTile><BloodTestIcon /></IconTile>} title="Blood test" meta="Book" />
          <ListRow leading={<IconTile><ClockIcon /></IconTile>} title="My bookings" meta="2 coming up" />
        </ListGroup>
        <PredictButton block>Book a visit</PredictButton>
      </CareCard>

      <div
        role="status"
        aria-live="polite"
        className="absolute top-[682px] left-6 z-30 flex h-[74px] w-[354px] items-center overflow-hidden rounded-[26px] border-[1.25px] border-white/85 bg-[linear-gradient(rgb(235_229_255/0.2),rgb(235_229_255/0.2)),linear-gradient(rgb(51_0_102/0.6),rgb(51_0_102/0.6))] ps-[18px] pe-3 text-[15px] leading-[1.25] font-medium text-white shadow-[inset_0_0_30px_rgb(66_0_128/0.2),0_14px_36px_rgb(20_0_56/0.38)] backdrop-blur-xl dark:border-white/20"
      >
        Account kept. Sharing and sync are back.
      </div>
    </CarePage>
  )
}
