import { DesktopPage, GoodToKnow, StatTiles, TrendCard } from "./parts"

export const title = "White: First run / Result"

const DAYS = [34, 22, 28, 18, 35, 27, 19, 26, 24, 24, 29, 20, 34, 21]

// Figma 903:17736: one result on desktop, Vitamin D 31 ng/mL within range, a 14-day line and low / high / last tested.
export default function WhiteFirstRunResult() {
  return (
    <DesktopPage
      title="Vitamin D"
      aside={
        <>
          <StatTiles
            stats={[
              { label: "Low", value: "20" },
              { label: "High", value: "50" },
              { label: "Last", value: "Jan" },
            ]}
          />
          <GoodToKnow>Placeholder values for design review.</GoodToKnow>
        </>
      }
    >
      <TrendCard value="31" unit="ng/mL" status="Within range" values={DAYS} label="Vitamin D over the last 14 days" />
    </DesktopPage>
  )
}
