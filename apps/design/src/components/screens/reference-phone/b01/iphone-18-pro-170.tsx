"use client"

import { LavenderGlassCard, OpenButton, SystemTabs, TwinClock, TwinHomePage } from "./parts"

export const title = "iPhone 18 Pro - 170"

// Figma 903:2471: the Twin home. The Twin age clock (38/44, -7 years, 76.8%),
// "3.6 years younger than your calendar age" with a 0.87× ageing pace, the body
// system tabs on Heart, and the Heart and blood vessels card running under the dock.
export default function IPhone18Pro170() {
  return (
    <TwinHomePage height={1040}>
      <TwinClock label="Twin Age clock: 38 of 44, 7 years younger, 76.8%">
        <p className="absolute top-[198px] left-1/2 -translate-x-1/2 text-[13px] tabular-nums">38/44</p>
        <span className="absolute top-[217px] left-1/2 -translate-x-1/2 rounded-full bg-brand px-1.5 py-1 text-[6.4px] leading-none font-medium whitespace-nowrap text-white dark:bg-primary">
          -7 YEARS
        </span>
        <p className="absolute top-[275px] left-1/2 -translate-x-1/2 text-[26px] leading-none tabular-nums">76.8%</p>
      </TwinClock>
      <p className="absolute top-[463px] left-1/2 w-[270px] -translate-x-1/2 text-center text-xl leading-[1.2]">
        3.6 years younger than your calendar age
      </p>
      <span className="absolute top-[534px] left-1/2 flex h-8 -translate-x-1/2 items-center rounded-full bg-lavender px-3.5 text-xs leading-5 whitespace-nowrap text-foreground tabular-nums">
        0.87× ageing pace
      </span>
      <SystemTabs top={591} />
      <LavenderGlassCard className="absolute top-[643px] left-3 h-[380px] w-[378px]" innerClassName="gap-6 p-7">
        <div className="flex w-full items-start justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-[21px] leading-[1.2] font-normal">Heart and blood vessels</h2>
            <p className="text-xs leading-[1.25]">2 results here are above range.</p>
          </div>
          <OpenButton label="Open Heart and blood vessels" />
        </div>
        <div className="h-[220px] w-full rounded-[32px] border border-brand/20 dark:border-white/15" />
      </LavenderGlassCard>
    </TwinHomePage>
  )
}
