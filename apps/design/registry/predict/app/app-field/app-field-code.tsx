"use client"

import { CodeInput } from "@workspace/ui/predict/app/app-field"

export function AppFieldCode() {
  return (
    <div className="flex flex-col items-center gap-6 font-app">
      <CodeInput aria-label="Verification code" />
      <CodeInput aria-label="Code in progress" defaultValue="482" highlight={3} />
    </div>
  )
}
