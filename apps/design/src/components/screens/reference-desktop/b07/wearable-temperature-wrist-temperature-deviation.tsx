import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopPage, GoodToKnow, StatTile, StatusChip } from "../b01/parts"
import { BigReading, LineChart } from "./parts"

export const title = "Wearable: Temperature / Wrist temperature deviation"

/** Fourteen nights of wrist deviation, oldest first (example values). */
const NIGHTS = [0.2, 0, -0.07, -0.2, 0.2, 0.31, 0.15, 0.12, -0.33, 0.2, -0.05, 0.3, 0.13, -0.05]

// Figma 903:18874: desktop wrist temperature deviation, +0.1 C with an in-range chip, a 14-day line chart, Low / Average / High and a note.
export default function WearableTemperatureWristTemperatureDeviation() {
  return (
    <DesktopPage
      title="Wrist deviation"
      aside={
        <>
          <div className="flex w-full gap-2.5">
            <StatTile label="Low" value="-0.4" />
            <StatTile label="Average" value="+0.1" />
            <StatTile label="High" value="+0.5" />
          </div>
          <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
        </>
      }
    >
      <SurfaceCard tone="lavender" padding="none" className="w-full items-start gap-2.5 p-5">
        <BigReading value="+0.1" unit="C" />
        <StatusChip>In your usual range</StatusChip>
        <LineChart
          values={NIGHTS}
          min={-0.4}
          max={0.4}
          label="Wrist temperature deviation over the last 14 days"
          startLabel="14 days ago"
          endLabel="Latest"
        />
      </SurfaceCard>
    </DesktopPage>
  )
}
