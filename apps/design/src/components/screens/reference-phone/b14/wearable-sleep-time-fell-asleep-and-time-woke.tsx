import * as React from "react"

import { GoodToKnow, Hairline, LavenderCard, PLACEHOLDER_CONTENT, StatusChip, WhitePage } from "./parts"

export const title = "Wearable: Sleep / Time fell asleep and time woke"

// Figma 903:7751: when Rohan fell asleep (11:10 pm) and woke (6:20 am) over the last 5 nights, both steady.
const ROWS = [
  { label: "Fell asleep", time: "11:10 pm" },
  { label: "Woke", time: "6:20 am" },
]

export default function WearableSleepTimeFellAsleepAndTimeWoke() {
  return (
    <WhitePage title="Fell asleep and woke" lead="Last 5 nights">
      <LavenderCard padding="none" className="p-2">
        <dl className="flex flex-col">
          {ROWS.map((row, index) => (
            <React.Fragment key={row.label}>
              {index > 0 ? <Hairline /> : null}
              <div className="flex items-center gap-2.5 px-3 py-3.5">
                <dt className="flex-1 text-base leading-none font-medium text-foreground">{row.label}</dt>
                <dd className="text-[15px] leading-none text-subtle tabular-nums">{row.time}</dd>
                <StatusChip className="w-[65px]">Steady</StatusChip>
              </div>
            </React.Fragment>
          ))}
        </dl>
      </LavenderCard>
      <GoodToKnow>{PLACEHOLDER_CONTENT}</GoodToKnow>
    </WhitePage>
  )
}
