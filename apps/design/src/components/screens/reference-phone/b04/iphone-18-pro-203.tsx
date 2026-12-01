import { CardHead, CardStack, GlowCard, PhonePage, SwitchRows, WeekDial } from "./parts"

export const title = "iPhone 18 Pro - 203"

// Figma 903:1493: Reminders under the week dial, "Choose when we nudge you."
// Morning brief, Evening wind-down and Weekly report on; Log a meal off.
export default function IPhone18Pro203() {
  return (
    <PhonePage dock="today">
      <WeekDial />
      <CardStack top={331}>
        <GlowCard className="h-[366px] justify-between p-[30px]">
          <CardHead title="Reminders" description="Choose when we nudge you." small />
          <SwitchRows
            rows={[
              { label: "Morning brief", on: true },
              { label: "Log a meal", on: false },
              { label: "Evening wind-down", on: true },
              { label: "Weekly report", on: true },
            ]}
          />
        </GlowCard>
      </CardStack>
    </PhonePage>
  )
}
