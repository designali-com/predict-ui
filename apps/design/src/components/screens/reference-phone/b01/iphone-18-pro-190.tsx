import { cn } from "@workspace/ui/lib/utils"

import { BigNumber, CardTitleRow, MarkerRow, TodayGlassCard, TodayPage } from "./parts"

export const title = "iPhone 18 Pro - 190"

// Figma 903:1925: the Blood report card open over Today. 58 of 61 markers in
// range as a row of bars, then Vitamin D, hs-CRP and HbA1c outside their range.

const BARS = 20
const IN_RANGE = 16

export default function IPhone18Pro190() {
  return (
    <TodayPage bodyTop={740}>
      <TodayGlassCard top={290} height={445} className="gap-5">
        <CardTitleRow title="Blood report" line="Apollo Diagnostics · 12 Nov" openLabel="Open the blood report" />
        <BigNumber value="58" caption="of 61 in range" />
        <div role="img" aria-label="58 of 61 markers in range" className="flex justify-between">
          {Array.from({ length: BARS }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-9 w-[7px] rounded-full",
                i < IN_RANGE ? "bg-brand dark:bg-primary" : "bg-lavender/50 dark:bg-white/10"
              )}
            />
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <MarkerRow title="Vitamin D" line="Below range, 30 to 100" value={<i>18 ng/mL</i>} />
          <MarkerRow title="hs-CRP" line="Above range, under 3" value={<i>3.4 mg/L</i>} />
          <MarkerRow title="HbA1c" line="Above range, under 5.7" value="5.9%" />
        </div>
      </TodayGlassCard>
    </TodayPage>
  )
}
