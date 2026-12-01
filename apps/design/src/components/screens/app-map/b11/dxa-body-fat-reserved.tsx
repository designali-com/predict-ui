import { GoodToKnow, ReservedMetric, WhitePage } from "./parts"

export const title = "DXA body fat (reserved)"

// Figma 915:10297: DXA body fat with no reading yet. "--" %, Reserved, the
// 14-day line, empty Low / Average / High and a note. (The app map shows this
// frame dimmed.)
export default function DxaBodyFatReserved() {
  return (
    <WhitePage title="Body fat">
      <ReservedMetric
        unit="%"
        points={[70, 25, 42, 82, 12, 10, 34, 82, 112, 18, 50, 42, 38, 8]}
        chartLabel="DXA body fat over 14 days, reserved"
      />
      <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
    </WhitePage>
  )
}
