import { Check } from "lucide-react"

import { MessagePage, PrimaryAction } from "./parts"

export const title = "White: Body / Body all clear"

// Figma 903:17944: desktop Body all-clear message, a check in a lavender circle, "All clear" and Back to Body.
export default function WhiteBodyBodyAllClear() {
  return (
    <MessagePage icon={Check} title="All clear" lead="Everything is in range.">
      <PrimaryAction>Back to Body</PrimaryAction>
    </MessagePage>
  )
}
