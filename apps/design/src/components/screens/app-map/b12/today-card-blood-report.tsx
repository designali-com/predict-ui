import { BigReading, CardHead, ReadingRow, TodayCard, TodayPage, Unit } from "./parts"

export const title = "Today card: Blood report"

// Figma 917:2040: the Blood report card open on Today. Apollo Diagnostics,
// 12 Nov: 58 of 61 in range as a row of bars, then Vitamin D, hs-CRP and
// HbA1c, the three outside their ranges.

const BARS = 20
const FILLED = 16

function RangeBars() {
  return (
    <div className="flex h-9 w-full items-stretch justify-between" role="img" aria-label="58 of 61 results in range">
      {Array.from({ length: BARS }, (_, i) => (
        <span
          key={i}
          className={i < FILLED ? "w-[7px] rounded-full bg-brand dark:bg-primary" : "w-[7px] rounded-full bg-tint dark:bg-white/10"}
        />
      ))}
    </div>
  )
}

export default function TodayCardBloodReport() {
  return (
    <TodayPage>
      <TodayCard top={289} className="h-[473px]">
        <CardHead title="Blood report" detail="Apollo Diagnostics · 12 Nov" open="Open blood report" />
        <div className="flex w-full flex-col gap-6">
          <BigReading value="58" note="of 61 in range" />
          <RangeBars />
        </div>
        <ReadingRow name="Vitamin D" detail="Below range, 30 to 100" reading={<Unit value="18" unit="ng/mL" />} />
        <ReadingRow name="hs-CRP" detail="Above range, under 3" reading={<Unit value="3.4" unit="mg/L" />} />
        <ReadingRow name="HbA1c" detail="Above range, under 5.7" reading="5.9%" />
      </TodayCard>
    </TodayPage>
  )
}
