"use client"

import * as React from "react"
import { ActivityIcon, HeartIcon, PlusIcon, ShieldIcon, SparkleIcon, UserIcon, type LucideIcon } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import { AppGlassBar } from "@workspace/ui/predict/app/app-glass"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { DesktopPage, PrimaryAction } from "./parts"

export const title = "Today / Mode on"

const DOCK: { label: string; Icon: LucideIcon }[] = [
  { label: "Today", Icon: ActivityIcon },
  { label: "Body", Icon: HeartIcon },
  { label: "Log", Icon: PlusIcon },
  { label: "You", Icon: UserIcon },
  { label: "Ask Predict", Icon: SparkleIcon },
]

// Figma 903:10830: Recovery mode switched on, on desktop. A shield, "Recovery mode is on", "Back to Today" and the floating dock.
export default function TodayModeOn() {
  const [active, setActive] = React.useState(0)
  return (
    <DesktopPage>
      <main className="absolute top-[179px] left-[47px] flex w-[1826px] flex-col items-start gap-5 pb-6">
        <div className="flex w-full flex-col items-center gap-3.5 text-center">
          <span aria-hidden className="h-[60px]" />
          <IconTile className="size-[120px] rounded-[60px] [&_svg]:size-[52px]">
            <ShieldIcon strokeWidth={1.25} />
          </IconTile>
          <h1 className="text-[28px] leading-[34px] font-medium">Recovery mode is on</h1>
          <p className="text-base leading-[22px] text-subtle">We have lightened today&apos;s targets.</p>
        </div>
        <PrimaryAction>Back to Today</PrimaryAction>
      </main>

      <nav aria-label="Quick" className="absolute top-[979px] left-1/2 z-20 -translate-x-1/2">
        <AppGlassBar className="flex h-[60px] w-[367px] items-center justify-center gap-1.5 bg-white/90 px-2 py-1.5 dark:bg-white/10">
          {DOCK.map(({ label, Icon }, index) => {
            const selected = index === active
            return (
              <PredictButton
                key={label}
                aria-label={label}
                aria-current={selected ? "page" : undefined}
                variant={selected ? "primary" : "ghost"}
                size="icon-lg"
                onClick={() => setActive(index)}
                className={cn("h-12 w-[60px] rounded-[26px]", !selected && "text-brand dark:text-primary")}
              >
                <Icon className="size-[22px]" />
              </PredictButton>
            )
          })}
        </AppGlassBar>
      </nav>
    </DesktopPage>
  )
}
