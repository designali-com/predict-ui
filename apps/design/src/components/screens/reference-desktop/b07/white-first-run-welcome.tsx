import { Heart } from "lucide-react"

import { MessagePage, PrimaryAction } from "./parts"

export const title = "White: First run / Welcome"

// Figma 903:17188: desktop first-run welcome, a heart in a lavender circle, "Welcome" and Begin.
export default function WhiteFirstRunWelcome() {
  return (
    <MessagePage icon={Heart} title="Welcome" lead="Start in two minutes.">
      <PrimaryAction>Begin</PrimaryAction>
    </MessagePage>
  )
}
