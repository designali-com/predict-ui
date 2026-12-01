import { BellRing } from "lucide-react"

import {
  AgeChips,
  AllMetricsCard,
  AppointmentNote,
  FamilyCard,
  GlassPanel,
  MenuCard,
  StreakRing,
  TodayScreen,
  TrendsCard,
} from "./parts"

export const title = "iPhone 18 Pro - 198"

// Figma 917:2995: the everything menu open as one tall glass panel: The Mehtas
// Family, the upcoming appointment with its bell, Try Recovery mode beside the
// 12 streak days, and All metrics.

export default function IPhone18Pro198() {
  return (
    <TodayScreen body dock="menu">
      <AgeChips />
      <TrendsCard />

      <GlassPanel className="top-[129px] left-2.5 h-[660px] w-[382px] gap-2.5 rounded-[48px] p-2.5">
        <FamilyCard />

        <MenuCard className="flex h-[73px] items-center gap-2 p-2 pe-[30px]">
          <AppointmentNote className="w-[263px] rounded-[58px] bg-lavender/20" />
          <button
            type="button"
            aria-label="Appointment reminder on"
            className="ms-auto flex size-8 items-center justify-center rounded-full text-brand outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
          >
            <BellRing className="size-7 fill-current" strokeWidth={1.5} />
          </button>
        </MenuCard>

        <div className="flex w-full gap-2.5">
          <MenuCard className="h-[159px] w-[174px] px-[21px] pt-[23px]">
            <h2 className="w-[117px] text-xl leading-6">Try Recovery mode</h2>
            <p className="mt-3 w-[127px] text-sm leading-[1.2]">Everything your connected sources have written today.</p>
          </MenuCard>
          <MenuCard className="h-[159px] w-[174px] px-[21px] pt-5">
            <h2 className="text-[21px] leading-6">Streak days</h2>
            <p className="mt-2 text-[10px] leading-2">Last 14 days</p>
            <StreakRing days={12} of={14} className="absolute top-[80px] left-0" />
          </MenuCard>
        </div>

        <AllMetricsCard />
      </GlassPanel>
    </TodayScreen>
  )
}
