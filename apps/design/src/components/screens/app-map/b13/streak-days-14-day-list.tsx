import { Bell, Check, ChevronRight } from "lucide-react"

import { IconTile } from "@workspace/ui/predict/app"

import { GlassPanel, OpenArrow, PanelHeading, TodayScreen } from "./parts"

export const title = "Streak days (14-day list)"

// Figma 917:2544: the Streak days card opened over Today: the last 14 days as
// rows, a tick for each synced day and a bell for Friday, which was missed.

const DAYS = [
  { day: "Mon", synced: true },
  { day: "Tue", synced: true },
  { day: "Wed", synced: true },
  { day: "Thu", synced: true },
  { day: "Fri", synced: false },
  { day: "Sat", synced: true },
]

export default function StreakDays14DayList() {
  return (
    <TodayScreen>
      <GlassPanel className="top-[289px] left-[11px] h-[473px] w-[381px] items-center gap-6 p-[30px]">
        <PanelHeading title="Streak days" text="Last 14 days" action={<OpenArrow label="Open streak days" />} />
        <ul className="flex w-full flex-col">
          {DAYS.map(({ day, synced }) => (
            <li key={day} className="-mb-[7px] last:mb-0">
              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-[20px] px-2 py-3 text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                <IconTile>
                  {synced ? <Check strokeWidth={1.75} /> : <Bell className="fill-current" strokeWidth={1.5} />}
                </IconTile>
                <span className="flex-1 text-base leading-none text-foreground">{day}</span>
                <span className="text-[15px] leading-none text-subtle">{synced ? "Synced" : "Missed"}</span>
                <ChevronRight aria-hidden className="size-4 text-subtle" strokeWidth={1.75} />
              </button>
            </li>
          ))}
        </ul>
      </GlassPanel>
    </TodayScreen>
  )
}
