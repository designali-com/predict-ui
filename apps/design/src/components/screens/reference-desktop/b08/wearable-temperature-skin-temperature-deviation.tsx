import { DesktopPage, GoodToKnow, StatTile, TrendCard } from "./parts"

export const title = "Wearable: Temperature / Skin temperature deviation"

const DAYS = [0.0, 0.15, -0.05, 0.45, -0.05, 0.37, 0.1, 0.44, 0.02, -0.12, 0.15, 0.32, 0.18, 0.05]
const STATS = [
  { label: "Low", value: "-0.3" },
  { label: "Average", value: "+0.2" },
  { label: "High", value: "+0.6" },
]

// Figma 903:18939: skin temperature deviation on desktop, +0.2 C in the usual range, a 14-day line and low / average / high.
export default function WearableTemperatureSkinTemperatureDeviation() {
  return (
    <DesktopPage
      title="Skin deviation"
      aside={
        <>
          <div className="flex w-full gap-2.5">
            {STATS.map((stat) => (
              <StatTile key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </div>
          <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
        </>
      }
    >
      <TrendCard
        value="+0.2"
        unit="C"
        status="In your usual range"
        values={DAYS}
        label="Skin temperature deviation over the last 14 days"
      />
    </DesktopPage>
  )
}
