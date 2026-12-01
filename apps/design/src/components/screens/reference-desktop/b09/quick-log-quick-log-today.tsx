import { SurfaceCard } from "@workspace/ui/predict/app"

import { Actions, DesktopDock, DesktopPage, GoodToKnow, PLACEHOLDER, WideLayout } from "./parts"

export const title = "Quick log / Quick log: Today"

// Figma 903:15378: today's quick log. Lunch 520 kcal, Run 5 km, Water 6 glasses, "Log something", and the dock on Add.
const ENTRIES = [
  { name: "Lunch", detail: "520 kcal" },
  { name: "Run", detail: "5 km" },
  { name: "Water", detail: "6 glasses" },
]

export default function QuickLogQuickLogToday() {
  return (
    <DesktopPage>
      <WideLayout title="Today" lead="Your log so far." side={<GoodToKnow>{PLACEHOLDER}</GoodToKnow>}>
        <ul className="flex w-full flex-col gap-5">
          {ENTRIES.map((entry) => (
            <li key={entry.name}>
              <SurfaceCard tone="lavender" padding="md" className="w-full gap-1.5 py-4">
                <p className="text-base leading-none font-medium text-foreground">{entry.name}</p>
                <p className="text-[13px] leading-[1.25] text-subtle">{entry.detail}</p>
              </SurfaceCard>
            </li>
          ))}
        </ul>
        <Actions primary="Log something" />
      </WideLayout>
      <DesktopDock active="add" />
    </DesktopPage>
  )
}
