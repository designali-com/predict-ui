import { Heart } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "White: First run / Welcome"

// Figma 903:6453: the first-run welcome: a heart in a lavender disc,
// "Welcome", start in two minutes, Begin.
export default function WhiteFirstRunWelcome() {
  return (
    <PromptPage
      icon={<Heart strokeWidth={1.5} />}
      title="Welcome"
      text="Start in two minutes."
      primary="Begin"
    />
  )
}
