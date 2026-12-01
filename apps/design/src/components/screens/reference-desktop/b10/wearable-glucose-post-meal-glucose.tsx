import { DesktopPage, GoodToKnow, StatTiles, TrendCard } from "./parts"

export const title = "Wearable: Glucose / Post-meal glucose"

const DAYS = [134, 105, 122, 149, 112, 112, 136, 139, 115, 148, 105, 121, 121, 150]

// Figma 903:20614: glucose one hour after a meal on desktop, 128 mg/dL in the usual range, a 14-day line and low / average / high.
export default function WearableGlucosePostMealGlucose() {
  return (
    <DesktopPage
      title="1 hour after meal"
      aside={
        <>
          <StatTiles
            stats={[
              { label: "Low", value: "105" },
              { label: "Average", value: "125" },
              { label: "High", value: "150" },
            ]}
          />
          <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
        </>
      }
    >
      <TrendCard
        value="128"
        unit="mg/dL"
        status="In your usual range"
        values={DAYS}
        label="Glucose one hour after meals over the last 14 days"
      />
    </DesktopPage>
  )
}
