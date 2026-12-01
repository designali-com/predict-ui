"use client"

import {
  AppField,
  AppFieldDescription,
  AppFieldLabel,
  AppInput,
} from "@workspace/ui/predict/app/app-field"

export function AppFieldDemo() {
  return (
    <AppField className="w-[290px] max-w-full font-app">
      <AppFieldLabel>Full name</AppFieldLabel>
      <AppInput placeholder="As on your ID" />
      <AppFieldDescription>We use it on your reports.</AppFieldDescription>
    </AppField>
  )
}
