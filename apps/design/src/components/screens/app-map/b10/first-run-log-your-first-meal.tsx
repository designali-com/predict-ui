import { Utensils } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "First run: log your first meal"

// Figma 915:1591: first run, a fork and knife in a lavender disc, "Log your
// first meal", Start and Later.

export default function FirstRunLogYourFirstMeal() {
  return (
    <PromptPage
      top={60}
      icon={<Utensils strokeWidth={1.5} />}
      title="Log your first meal"
      text="Try saying what you ate."
      primary="Start"
      secondary="Later"
    />
  )
}
