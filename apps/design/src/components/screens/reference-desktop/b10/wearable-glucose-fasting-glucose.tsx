import { DesktopPage, GoodToKnow, StatTiles, TrendCard } from "./parts"

export const title = "Wearable: Glucose / Fasting glucose"

const DAYS = [99, 92.2, 87.3, 92.8, 98.4, 85.4, 85.4, 84, 87.8, 85.4, 86.1, 98.4, 97.8, 87.2]

// Figma 903:20549: fasting glucose on desktop, 92 mg/dL in the usual range, a 14-day line and low / average / high.
export default function WearableGlucoseFastingGlucose() {
  return (
    <DesktopPage
      title="Fasting glucose"
      aside={
        <>
          <StatTiles
            stats={[
              { label: "Low", value: "84" },
              { label: "Average", value: "91" },
              { label: "High", value: "99" },
            ]}
          />
          <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
        </>
      }
    >
      <TrendCard
        value="92"
        unit="mg/dL"
        status="In your usual range"
        values={DAYS}
        label="Fasting glucose over the last 14 days"
      />
    </DesktopPage>
  )
}
