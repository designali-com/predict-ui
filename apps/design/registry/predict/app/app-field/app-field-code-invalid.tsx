"use client"

import { CodeInput } from "@workspace/ui/predict/app/app-field"

export function AppFieldCodeInvalid() {
  return (
    <div className="flex flex-col items-center gap-6 font-app">
      <CodeInput aria-label="Wrong code" defaultValue="482913" invalid />
      <CodeInput aria-label="Expired code" defaultValue="482913" invalid invalidTone="warning" />
    </div>
  )
}
