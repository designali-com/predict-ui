import { ChipRowsCard, DesktopPage, GoodToKnow } from "./parts"

export const title = "Wearable: Sleep / Time fell asleep and time woke"

// Figma 903:19679: the last 5 nights on desktop, fell asleep 11:10 pm and woke 6:20 am, both steady.
export default function WearableSleepTimeFellAsleepAndTimeWoke() {
  return (
    <DesktopPage title="Fell asleep and woke" lead="Last 5 nights" aside={<GoodToKnow />}>
      <ChipRowsCard
        label="Sleep times"
        rows={[
          { label: "Fell asleep", value: "11:10 pm", chip: "Steady" },
          { label: "Woke", value: "6:20 am", chip: "Steady" },
        ]}
      />
    </DesktopPage>
  )
}
