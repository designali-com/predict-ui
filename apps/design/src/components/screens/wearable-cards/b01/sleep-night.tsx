"use client"

import * as React from "react"

import { GlassTabs } from "@workspace/ui/components/liquid-glass/glass-tabs"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { BackButton, TopBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"
import { SleepNightCard } from "@workspace/ui/predict/health/sleep-night-card"
import { WearableStoryRow } from "@workspace/ui/predict/health/wearable-story-row"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

export const title = "Sleep, night"

// Figma 1038:1464: Sleep adopted into the app page. Back, Rohan, the Day / Week
// / Month glass tabs, last night's sleep (7 h 40 m against an 8 h 20 m usual,
// then the stages) on a glow card, the Daily score row and the dock.

const RANGES = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
] as const

type Range = (typeof RANGES)[number]["value"]

export default function SleepNight() {
  const [range, setRange] = React.useState<Range>("week")
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <TopBar
        className="absolute inset-x-0 top-0 items-start pt-[51px] pr-[47px] pl-[37px]"
        start={<BackButton className="mt-2 size-11" />}
        end={<PersonAvatar name="Rohan" src={APP_ASSETS.avatarRohan} size="lg" />}
      />
      <GlassTabs
        aria-label="Range"
        options={RANGES}
        value={range}
        onValueChange={setRange}
        size="lg"
        highlightClassName="bg-brand shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
        className="absolute top-[141px] left-1/2 z-20 flex! h-10 w-[311px] -translate-x-1/2 border border-black/10 bg-background! p-[3px] dark:border-white/15 [&_[data-checked]]:text-white [&>*]:flex-1 [&>*]:font-normal"
      />
      <div className="absolute inset-x-0 top-[193px] bottom-0 flex flex-col items-center gap-3 overflow-y-auto pb-[120px] [scrollbar-width:none]">
        <SurfaceCard tone="glow" radius="lg" padding="none" className="w-[346px] shrink-0 items-stretch gap-3 rounded-[32px] p-6">
          <h1 className="text-[30px] leading-9 font-medium text-foreground">Sleep</h1>
          <SleepNightCard className="max-w-none rounded-none border-0 bg-transparent p-0 shadow-none dark:bg-transparent" />
        </SurfaceCard>
        <WearableStoryRow
          kind="daily-score-outside"
          scoreIndex={0}
          className="w-[346px] max-w-none shrink-0 items-start gap-3 rounded-[32px] border-transparent bg-lavender/20 p-6 dark:bg-lavender/10"
        />
      </div>
      <AppDock active="today" />
    </Screen>
  )
}
