"use client"

import { ElementDot, type ElementDotKind } from "@workspace/ui/predict/health/element-dot"

const kinds: ElementDotKind[] = [
  "reading",
  "last-reading",
  "missed",
  "earlier",
  "soft-edge",
  "off-scale",
  "off-scale-above",
  "not-yet",
]

export function ElementDotDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {kinds.map((kind) => (
        <ElementDot key={kind} kind={kind} />
      ))}
    </div>
  )
}
