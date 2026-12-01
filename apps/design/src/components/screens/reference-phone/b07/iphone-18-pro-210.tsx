import { Trash } from "lucide-react"

import { PredictButton, SettingsState, SoftAction } from "./parts"

export const title = "iPhone 18 Pro - 210"

// Figma 927:2287: Delete your account? on Twin. The lavender bin, "This removes
// your data. It cannot be undone.", Delete account and Keep it, over the dock.
export default function IPhone18Pro210() {
  return (
    <SettingsState
      top={276}
      icon={<Trash strokeWidth={1.5} />}
      title="Delete your account?"
      text="This removes your data. It cannot be undone."
    >
      <div className="flex w-[280px] flex-col gap-4">
        <PredictButton block>Delete account</PredictButton>
        <SoftAction>Keep it</SoftAction>
      </div>
    </SettingsState>
  )
}
