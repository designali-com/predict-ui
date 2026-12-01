import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"

import { AgeChips, AllMetricsCard, AppointmentNote, FamilyCard, GlassPanel, TodayScreen, TrendsCard } from "./parts"

export const title = "iPhone 18 Pro - 192"

// Figma 917:2768: Today with the everything menu open: three notifications
// stacked over the body (Upcoming appointment on top), then a glass panel with
// The Mehtas Family (72% this week) and All metrics.

export default function IPhone18Pro192() {
  return (
    <TodayScreen body dock="menu">
      <AgeChips />
      <TrendsCard />

      <div aria-label="Notifications" className="absolute top-[282px] left-1/2 z-20 h-[92px] w-[263px] -translate-x-1/2">
        <AppointmentNote aria-hidden className="absolute inset-x-6 top-[15px] bg-background/50 opacity-60 backdrop-blur-md" />
        <AppointmentNote aria-hidden className="absolute inset-x-2 top-[25px] bg-background/60 opacity-80 backdrop-blur-md" />
        <GlassCard tint={0.6} className="absolute inset-x-0 top-[35px] rounded-[24px] bg-lavender/20">
          <AppointmentNote />
        </GlassCard>
      </div>

      <GlassPanel className="top-[384px] left-2.5 h-[405px] w-[382px] gap-2.5 rounded-[48px] p-2.5">
        <FamilyCard />
        <AllMetricsCard />
      </GlassPanel>
    </TodayScreen>
  )
}
