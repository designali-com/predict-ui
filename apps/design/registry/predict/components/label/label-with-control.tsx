"use client"

import { Label } from "@workspace/ui/components/label"

export function LabelWithControl() {
  return (
    <Label>
      <input type="checkbox" defaultChecked className="size-4 accent-primary" />
      Share results with my clinician
    </Label>
  )
}
