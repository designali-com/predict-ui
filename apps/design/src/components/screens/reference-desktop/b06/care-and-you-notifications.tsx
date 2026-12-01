import { DesktopShell, PageHeading, SwitchCard, TwoColumn } from "./parts"

export const title = "Care and You / Notifications"

// Figma 903:13582: notification switches (report ready, daily brief, family alerts on; offers off).
export default function CareAndYouNotifications() {
  return (
    <DesktopShell>
      <PageHeading title="Notifications" lead="Choose what to hear about." />
      <TwoColumn>
        <SwitchCard
          items={[
            { label: "Report ready", on: true },
            { label: "Daily brief", on: true },
            { label: "Family alerts", on: true },
            { label: "Offers", on: false },
          ]}
        />
      </TwoColumn>
    </DesktopShell>
  )
}
