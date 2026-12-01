import { DesktopPage, GoodToKnow, TintField } from "../b01/parts"
import { PrimaryAction } from "./parts"

export const title = "Quick log / Vitals"

// Figma 903:14905: desktop vitals log, blood pressure, pulse and temperature fields, Save, and a Good to know card.
export default function QuickLogVitals() {
  return (
    <DesktopPage title="Log vitals" lead="Add a reading." aside={<GoodToKnow />}>
      <TintField label="Blood pressure" defaultValue="120 / 80" />
      <TintField label="Pulse" defaultValue="64 bpm" />
      <TintField label="Temperature" defaultValue="36.8 C" />
      <div className="flex gap-3">
        <PrimaryAction>Save</PrimaryAction>
      </div>
    </DesktopPage>
  )
}
