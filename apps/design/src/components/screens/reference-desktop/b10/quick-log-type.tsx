import { Actions, DesktopPage, GoodToKnow, TintField } from "./parts"

export const title = "Quick log / Type"

// Figma 903:15662: typing a log on desktop, "Type your entry", plain words ("Two eggs and toast") and Log.
export default function QuickLogType() {
  return (
    <DesktopPage title="Type your entry" lead="Plain words are fine." aside={<GoodToKnow />}>
      <TintField label="Entry" defaultValue="Two eggs and toast" />
      <Actions primary="Log" />
    </DesktopPage>
  )
}
