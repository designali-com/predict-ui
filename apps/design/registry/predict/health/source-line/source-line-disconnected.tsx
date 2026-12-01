"use client"

import { SourceLine } from "@workspace/ui/predict/health/source-line"

export function SourceLineDisconnected() {
  return (
    <div className="flex w-full max-w-[342px] flex-col gap-2">
      <SourceLine kind="disconnected" app="Apple Health" />
      <SourceLine kind="one-device" pressed />
    </div>
  )
}
