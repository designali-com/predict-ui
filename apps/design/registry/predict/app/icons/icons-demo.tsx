"use client"

import {
  AppleIcon,
  BloodTestIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  GridIcon,
  PredictMark,
  TodayIcon,
  TwinIcon,
} from "@workspace/ui/predict/app/icons"

const icons = [
  { name: "PredictMark", icon: <PredictMark className="h-6 w-auto" /> },
  { name: "TodayIcon", icon: <TodayIcon /> },
  { name: "TwinIcon", icon: <TwinIcon /> },
  { name: "GridIcon", icon: <GridIcon /> },
  { name: "ChevronLeftIcon", icon: <ChevronLeftIcon /> },
  { name: "ChevronRightIcon", icon: <ChevronRightIcon /> },
  { name: "BloodTestIcon", icon: <BloodTestIcon /> },
  { name: "ClockIcon", icon: <ClockIcon /> },
  { name: "AppleIcon", icon: <AppleIcon /> },
]

export function IconsDemo() {
  return (
    <div className="grid w-full max-w-xl grid-cols-2 gap-3 font-app sm:grid-cols-3">
      {icons.map(({ name, icon }) => (
        <div
          key={name}
          className="flex flex-col items-center gap-3 rounded-2xl border border-border p-4 text-foreground"
        >
          <div className="flex h-8 items-center justify-center">{icon}</div>
          <span className="text-xs text-muted-foreground">{name}</span>
        </div>
      ))}
    </div>
  )
}
