import { GoodToKnow, ReservedMetric, WhitePage } from "./parts"

export const title = "DXA lean mass (reserved)"

// Figma 915:10377: DXA lean mass with no reading yet. "--" kg, Reserved, the
// 14-day line, empty Low / Average / High and a note. (The app map shows this
// frame dimmed.)
export default function DxaLeanMassReserved() {
  return (
    <WhitePage title="Lean mass">
      <ReservedMetric
        unit="kg"
        points={[98, 64, 102, 22, 104, 36, 96, 30, 96, 64, 112, 8, 20, 22]}
        chartLabel="DXA lean mass over 14 days, reserved"
      />
      <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
    </WhitePage>
  )
}
