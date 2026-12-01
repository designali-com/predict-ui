import { GoodToKnow, Hairline, LavenderCard, SwitchRow, WhitePage } from "./parts"

export const title = "Consent"

// Figma 915:6262: You > Consent, "Change any time." Share with doctor and
// wearable data on, research use off.

const ROWS = [
  { label: "Share with doctor", on: true },
  { label: "Research use", on: false },
  { label: "Wearable data", on: true },
]

export default function Consent() {
  return (
    <WhitePage title="Your consent" lead="Change any time.">
      <LavenderCard padding="none" className="p-2">
        {ROWS.map((row, index) => (
          <div key={row.label} className="contents">
            {index > 0 ? <Hairline /> : null}
            <SwitchRow label={row.label} defaultChecked={row.on} />
          </div>
        ))}
      </LavenderCard>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
