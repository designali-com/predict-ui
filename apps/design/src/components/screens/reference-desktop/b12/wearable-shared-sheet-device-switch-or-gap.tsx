import { SheetDialog } from "./parts"

export const title = "Wearable: Shared / Sheet: device switch or gap"

// Figma 903:21932: "Device changed" dialog over a dimmed page, before Apple Watch and after Garmin from 4 Nov, and Got it.
export default function WearableSharedSheetDeviceSwitchOrGap() {
  return (
    <SheetDialog
      id="device-changed"
      title="Device changed"
      text="You switched watches on 4 Nov."
      options={[
        { title: "Before", text: "Apple Watch" },
        { title: "After", text: "Garmin" },
      ]}
      action="Got it"
    />
  )
}
