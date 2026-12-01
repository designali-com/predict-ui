"use client"

import {
  AppField,
  AppFieldError,
  AppFieldLabel,
  AppInput,
} from "@workspace/ui/predict/app/app-field"

export function AppFieldInvalid() {
  return (
    <AppField invalid className="w-[290px] max-w-full font-app">
      <AppFieldLabel>Email</AppFieldLabel>
      <AppInput type="email" defaultValue="asha@" />
      <AppFieldError>Enter a full email address.</AppFieldError>
    </AppField>
  )
}
