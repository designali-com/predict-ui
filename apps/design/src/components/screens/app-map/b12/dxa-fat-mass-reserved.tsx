import { GoodToKnow, LavenderCard } from "../b01/parts"
import { StatTiles, StatusChip, TrendLine, WhitePage } from "../b05/parts"
import { Dimmed } from "./parts"

export const title = "DXA fat mass (reserved)"

// Figma 915:10337: Fat mass from a DXA scan, reserved for later: no reading
// ("-- kg"), a "Reserved" chip, a sample 14-day line and empty Low / Average /
// High. Figma shows the whole frame at 40%.
export default function DxaFatMassReserved() {
  return (
    <Dimmed>
      <WhitePage title="Fat mass">
        <LavenderCard className="gap-2.5">
          <p className="flex items-end gap-2 leading-none whitespace-nowrap">
            <span className="text-[56px] font-medium text-foreground">--</span>
            <span className="pb-1.5 text-lg text-subtle">kg</span>
          </p>
          <StatusChip tone="warning" className="self-start">
            Reserved
          </StatusChip>
          <TrendLine
            points={[9.8, 11.5, 112, 57.4, 12.4, 8, 62.6, 39.7, 78.5, 108.5, 68.8, 44.1, 26.5, 75]}
            label="Sample line: fat mass is not measured yet"
          />
          <div className="flex w-full justify-between text-xs leading-none text-subtle">
            <span>14 days ago</span>
            <span>Latest</span>
          </div>
        </LavenderCard>
        <StatTiles
          stats={[
            { label: "Low", value: "--" },
            { label: "Average", value: "--" },
            { label: "High", value: "--" },
          ]}
        />
        <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
      </WhitePage>
    </Dimmed>
  )
}
