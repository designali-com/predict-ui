import { cn } from "@workspace/ui/lib/utils"

import { BigNumber, CardTitleRow, MarkerRow, TodayGlassCard, TodayPage } from "./parts"

export const title = "iPhone 18 Pro - 191"

// Figma 903:2061: the Muscle age card open over Today. 40, 9 years older, on a
// scale of ticks and a progress bar, then the three factors it comes from:
// RFF 2.96, CF 2.72 and MHF 5.78.

const TICKS = 50
/** Every fifth tick is long; the long ones up to here are violet. */
const FILLED_UNTIL = 31

export default function IPhone18Pro191() {
  return (
    <TodayPage bodyTop={740}>
      <TodayGlassCard top={290} height={445} className="gap-5">
        <CardTitleRow title="Muscle age" line="Calculated from 7 of 7 body systems." openLabel="Open Muscle age" />
        <BigNumber value="40" caption="9 years older" />
        <div role="img" aria-label="Muscle age 40, 9 years older than your calendar age" className="flex flex-col gap-2.5">
          <div className="flex h-[18px] items-center justify-between px-1">
            {Array.from({ length: TICKS }, (_, i) => {
              const long = i % 5 === 0
              return (
                <span
                  key={i}
                  className={cn(
                    "w-[2px] rounded-full",
                    long ? "h-[18px]" : "h-2.5",
                    long && i <= FILLED_UNTIL ? "bg-brand dark:bg-primary" : "bg-black/20 dark:bg-white/25"
                  )}
                />
              )
            })}
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-black/15 dark:bg-white/15">
            <div className="h-full w-[52%] rounded-full bg-brand dark:bg-primary" />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <MarkerRow title="RFF" line="Renal Filtration Factor" value="2.96" strong />
          <MarkerRow title="CF" line="Cardiometabolic Function" value="2.72" strong />
          <MarkerRow title="MHF" line="Musculoskeletal Health Factotor" value="5.78" strong />
        </div>
      </TodayGlassCard>
    </TodayPage>
  )
}
