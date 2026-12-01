import { BigReading, CardHead, ReadingRow, TodayCard, TodayPage } from "./parts"

export const title = "Today card: Muscle age 40"

// Figma 917:2182: the Muscle age card open on Today. 40, nine years older,
// calculated from 7 of 7 body systems, a tick scale with its bar, then RFF,
// CF and MHF with their factors.

const TICKS = 30
/** Ticks drawn taller and violet along the scale. */
const MARKED = new Set([0, 4, 8, 11, 14, 17])

function MuscleScale() {
  return (
    <div className="flex w-full flex-col gap-3" role="img" aria-label="Muscle age on its scale, a little over half way">
      <div className="flex h-[18px] w-full items-end justify-between">
        {Array.from({ length: TICKS }, (_, i) => (
          <span
            key={i}
            className={
              MARKED.has(i)
                ? "h-[18px] w-[3px] rounded-full bg-brand dark:bg-primary"
                : i < 18
                  ? "h-3 w-0.5 rounded-full bg-brand/40 dark:bg-primary/40"
                  : "h-3 w-0.5 rounded-full bg-[#d4d4d4] dark:bg-white/20"
            }
          />
        ))}
      </div>
      <span className="relative h-3 w-full overflow-hidden rounded-full bg-[#d9d9d9] dark:bg-white/15">
        <span className="absolute inset-y-0 left-0 w-[52%] rounded-full bg-brand dark:bg-primary" />
      </span>
    </div>
  )
}

export default function TodayCardMuscleAge40() {
  return (
    <TodayPage>
      <TodayCard top={289} className="h-[473px]">
      <CardHead title="Muscle age" detail="Calculated from 7 of 7 body systems." open="Open muscle age" />
      <div className="flex w-full flex-col gap-6">
        <BigReading value="40" note="9 years older" />
        <MuscleScale />
      </div>
      <ReadingRow name="RFF" detail="Renal Filtration Factor" reading={<b>2.96</b>} />
      <ReadingRow name="CF" detail="Cardiometabolic Function" reading={<b>2.72</b>} />
      <ReadingRow name="MHF" detail="Musculoskeletal Health Factotor" reading={<b>5.78</b>} />
      </TodayCard>
    </TodayPage>
  )
}
