"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn } from "cn"

import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"

import { AppGlassBar, AppGlassCircle } from "./app-glass"
import { GridIcon, PredictMark, TodayIcon, TwinIcon } from "./icons"

// The floating dock at the bottom of every main screen: the everything menu,
// the Today / Twin switch, and Ask PREDICT. Frosted liquid glass, 311 × 60,
// 20px above the bottom edge.

type DockTab = "today" | "twin"

const tabs: { value: DockTab; label: string; Icon: typeof TodayIcon }[] = [
  { value: "today", label: "Today", Icon: TodayIcon },
  { value: "twin", label: "Twin", Icon: TwinIcon },
]

type AppDockProps = Omit<React.ComponentProps<"nav">, "onChange"> & {
  /** The selected tab, or none (as on Care, Family and the other pages). */
  active?: DockTab | null
  onTabChange?: (tab: DockTab) => void
  onMenu?: () => void
  onAsk?: () => void
}

function AppDock({ active = null, onTabChange, onMenu, onAsk, className, ...props }: AppDockProps) {
  return (
    <nav
      data-slot="app-dock"
      aria-label="Main"
      className={cn(
        "absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between",
        className
      )}
      {...props}
    >
      <AppGlassCircle aria-label="Everything" onClick={onMenu} className="bg-white/90 dark:bg-white/10">
        <GridIcon />
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        {tabs.map(({ value, label, Icon }) => {
          const selected = active === value
          return (
            <ButtonPrimitive
              key={value}
              aria-label={label}
              aria-current={selected ? "page" : undefined}
              data-glass-host={selected ? "" : undefined}
              onClick={() => onTabChange?.(value)}
              className={cn(
                "relative flex items-center justify-center gap-1 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                selected
                  ? "h-12 bg-brand px-[18px] text-base leading-6 text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
                  : "h-10 px-4 text-foreground"
              )}
            >
              {selected ? <GlassLayer material="tinted" /> : null}
              {selected ? <span>{label}</span> : null}
              <Icon filled={selected} className={selected ? "text-white" : undefined} />
            </ButtonPrimitive>
          )
        })}
      </AppGlassBar>

      <AppGlassCircle aria-label="Ask PREDICT" onClick={onAsk} className="bg-white/90 dark:bg-white/10">
        <PredictMark className="h-[20px] w-[18px] text-foreground" />
      </AppGlassCircle>
    </nav>
  )
}

export { AppDock, type AppDockProps, type DockTab }
