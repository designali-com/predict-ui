"use client"

import { AppField, AppFieldLabel, AppPrefixInput } from "@workspace/ui/predict/app/app-field"

export function AppFieldPrefix() {
  return (
    <AppField className="w-[290px] max-w-full font-app">
      <AppFieldLabel>Phone number</AppFieldLabel>
      <AppPrefixInput prefix="+91" type="tel" inputMode="tel" placeholder="98765 43210" />
    </AppField>
  )
}
