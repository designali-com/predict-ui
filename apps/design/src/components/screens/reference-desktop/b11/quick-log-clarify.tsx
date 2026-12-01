import { Actions, DesktopPage, GoodToKnow, OptionCard } from "./parts"

export const title = "Quick log / Clarify"

// Figma 903:15790: clarifying a logged drink on desktop, tea with or without milk (small cup) and Pick one.
export default function QuickLogClarify() {
  return (
    <DesktopPage title="Which one?" lead="We were not sure." aside={<GoodToKnow />}>
      <OptionCard title="Tea with milk" text="Small cup." />
      <OptionCard title="Tea without milk" text="Small cup." />
      <Actions primary="Pick one" />
    </DesktopPage>
  )
}
