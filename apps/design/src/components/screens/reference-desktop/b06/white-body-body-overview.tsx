"use client"

import * as React from "react"
import { Activity, Heart, Plus, Sparkles, User, type LucideIcon } from "lucide-react"

import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { cn } from "@workspace/ui/lib/utils"
import { AppGlassBar } from "@workspace/ui/predict/app/app-glass"
import { AppChip } from "@workspace/ui/predict/app/indicators"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopShell, GoodToKnow, PageHeading, TwoColumn } from "./parts"

export const title = "White: Body / Body overview"

// Figma 903:17805: body overview, a ring of 5 of 6 systems in range with "1 to watch",
// and the floating navigation at the bottom with Body selected.

/** 240px ring: an open violet arc for the share of systems in range. */
function RangeRing({ inRange, total }: { inRange: number; total: number }) {
  const size = 240
  const stroke = 12
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const share = inRange / total
  return (
    <div className="relative size-[240px]">
      <svg aria-hidden width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${c * share} ${c}`}
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <p className="text-[58px] leading-none font-medium text-foreground tabular-nums">
          {inRange} of {total}
        </p>
        <p className="text-sm leading-none text-subtle">in range</p>
      </div>
    </div>
  )
}

const floatingTabs: { value: string; label: string; Icon: LucideIcon }[] = [
  { value: "today", label: "Today", Icon: Activity },
  { value: "body", label: "Body", Icon: Heart },
  { value: "log", label: "Quick log", Icon: Plus },
  { value: "you", label: "You", Icon: User },
  { value: "ask", label: "Ask PREDICT", Icon: Sparkles },
]

/** The 367 × 60 frosted glass bar of round icon buttons, the selected one violet glass. */
function FloatingNav() {
  const [active, setActive] = React.useState("body")
  return (
    <nav aria-label="Quick" className="absolute top-[979px] left-1/2 z-30 -translate-x-1/2">
      <AppGlassBar className="flex h-[60px] w-[367px] items-center justify-center gap-1.5 rounded-[40px] border border-border bg-background/90 px-2 py-1.5">
        {floatingTabs.map(({ value, label, Icon }) => {
          const selected = value === active
          return (
            <button
              key={value}
              type="button"
              aria-label={label}
              aria-current={selected ? "page" : undefined}
              data-glass-host={selected ? "" : undefined}
              onClick={() => setActive(value)}
              className={cn(
                "relative flex h-12 w-[60px] items-center justify-center rounded-[26px] outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                selected ? "bg-brand text-white" : "text-brand dark:text-primary"
              )}
            >
              {selected ? <GlassLayer material="tinted" /> : null}
              <Icon className="relative size-[22px]" strokeWidth={1.5} />
            </button>
          )
        })}
      </AppGlassBar>
    </nav>
  )
}

export default function WhiteBodyBodyOverview() {
  return (
    <DesktopShell overlay={<FloatingNav />}>
      <PageHeading title="Body" lead="All systems" />
      <TwoColumn
        aside={<GoodToKnow>Placeholder values for design review.</GoodToKnow>}
      >
        <SurfaceCard tone="lavender" padding="lg" className="w-full items-center gap-3">
          <RangeRing inRange={5} total={6} />
          <AppChip size="sm" className="bg-background/60 font-normal text-[#268c59] shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:text-emerald-400">
            1 to watch
          </AppChip>
        </SurfaceCard>
      </TwoColumn>
    </DesktopShell>
  )
}
