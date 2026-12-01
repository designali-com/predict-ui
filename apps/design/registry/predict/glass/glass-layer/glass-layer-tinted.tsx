"use client"

import { CalendarIcon } from "lucide-react"

import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"

export function GlassLayerTinted() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <button
        type="button"
        data-glass-host=""
        className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <GlassLayer material="tinted" />
        <CalendarIcon className="size-4" />
        Book a draw
      </button>
      <button
        type="button"
        data-glass-host=""
        className="inline-flex h-11 cursor-pointer items-center rounded-xl bg-secondary px-5 text-sm font-semibold text-secondary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <GlassLayer material="tinted" swell={false} />
        Still glass
      </button>
    </div>
  )
}
