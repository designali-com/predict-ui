import { Lock } from "lucide-react"

import { MessagePage, PrimaryAction } from "./parts"

export const title = "Quick log / Lock screen"

// Figma 903:15032: desktop lock-screen logging message, a lock glyph, "Log from lock screen" and Add widget.
export default function QuickLogLockScreen() {
  return (
    <MessagePage icon={Lock} title="Log from lock screen" lead="Add a widget to log in one tap.">
      <PrimaryAction>Add widget</PrimaryAction>
    </MessagePage>
  )
}
