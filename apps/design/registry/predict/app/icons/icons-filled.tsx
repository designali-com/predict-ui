"use client"

import { TodayIcon, TwinIcon } from "@workspace/ui/predict/app/icons"

export function IconsFilled() {
  return (
    <div className="flex items-center gap-4 font-app">
      <span className="flex h-12 items-center gap-2 rounded-full px-4 text-foreground">
        <TodayIcon />
        <TwinIcon />
      </span>
      <span className="flex h-12 items-center gap-2 rounded-full bg-brand px-4 text-white">
        <TodayIcon filled />
        <TwinIcon filled />
      </span>
    </div>
  )
}
