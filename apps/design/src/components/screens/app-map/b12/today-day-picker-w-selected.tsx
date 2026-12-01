import { AgeChip } from "../../today/b01/parts"
import { DayCard, TodayPage } from "./parts"

export const title = "Today: day picker (W selected)"

// Figma 917:1894: Today while picking a day. Wednesday in the violet halo at
// the top of the ring, its day card (score 25 of 100, a walk and a snack) with
// the days either side peeking in, and Muscle Age 34 / Twin Age 56 on the body.
export default function TodayDayPickerWSelected() {
  return (
    <TodayPage picking>
      <DayCard className="h-[296px]" style={{ left: -217, top: 320 }} />
      <DayCard className="h-[340px]" style={{ left: 48, top: 243 }} />
      <DayCard className="h-[296px]" style={{ left: 355, top: 320 }} />
      <AgeChip label="Muscle Age" value="34" className="w-[135px]" style={{ left: 209, top: 644 }} />
      <AgeChip label="Twin Age" value="56" className="w-[134px]" style={{ left: 52, top: 715 }} />
    </TodayPage>
  )
}
