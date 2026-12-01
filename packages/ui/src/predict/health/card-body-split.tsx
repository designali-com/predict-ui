"use client"

import * as React from "react"

import {
  MetricCardShell,
  type MetricCardShellProps,
} from "@workspace/ui/predict/health/metric-card-kit"

// "Card / Body split": body weight split into fat and everything else, from a
// clinic analyser. One bar, two parts, sized by weight, with the parts named
// underneath.

type CardBodySplitState = "clinic-analyser"

type CardBodySplitProps = MetricCardShellProps & {
  state?: CardBodySplitState
  /** Fat mass, in `massUnit`. */
  fat?: number
  /** Everything else (fat-free mass), in `massUnit`. */
  fatFree?: number
  massUnit?: string
  fatLabel?: React.ReactNode
  fatFreeLabel?: React.ReactNode
  /** A line under the fat-free part, e.g. muscle and water. */
  fatFreeDetail?: React.ReactNode
}

function CardBodySplit({
  state = "clinic-analyser",
  fat = 15.2,
  fatFree = 57,
  massUnit = "kg",
  value,
  unit = "kg",
  date = "18 Nov",
  sentence,
  fatLabel = "Fat",
  fatFreeLabel = "Fat-free",
  fatFreeDetail = "of which muscle 31 kg, water 41 L",
  ...props
}: CardBodySplitProps) {
  const total = fat + fatFree
  const share = total > 0 ? fat / total : 0
  const fatWidth = `calc(${(share * 100).toFixed(2)}% - 1.5px)`
  const fatFreeWidth = `calc(${((1 - share) * 100).toFixed(2)}% - 1.5px)`

  return (
    <MetricCardShell
      data-card="body-split"
      data-state={state}
      value={value ?? Math.round(total * 10) / 10}
      unit={unit}
      date={date}
      sentence={
        sentence ??
        `${fat} ${massUnit} fat and ${fatFree} ${massUnit} everything else, by the clinic analyser.`
      }
      {...props}
    >
      <div
        role="img"
        aria-label={`${fat} ${massUnit} fat, ${fatFree} ${massUnit} fat-free, of ${Math.round(total * 10) / 10} ${massUnit}.`}
        data-slot="body-split-bar"
        className="flex h-9 w-full gap-[3px]"
      >
        <span
          style={{ width: fatWidth }}
          className="h-full rounded-[10px] bg-brand/40 dark:bg-white/40"
        />
        <span
          style={{ width: fatFreeWidth }}
          className="h-full rounded-[10px] bg-brand/75 dark:bg-white/80"
        />
      </div>
      <div data-slot="body-split-parts" className="flex w-full gap-[3px]">
        <div
          style={{ width: fatWidth }}
          className="flex min-w-[64px] shrink-0 flex-col gap-0.5"
        >
          <p className="text-[12px] leading-[1.35] text-subtle">{fatLabel}</p>
          <p className="text-[16px] leading-[1.25] font-medium whitespace-nowrap text-foreground">
            {fat} {massUnit}
          </p>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="text-[12px] leading-[1.35] text-subtle">
            {fatFreeLabel}
          </p>
          <p className="text-[16px] leading-[1.25] font-medium whitespace-nowrap text-foreground">
            {fatFree} {massUnit}
          </p>
          {fatFreeDetail ? (
            <p className="text-[12px] leading-[1.35] text-subtle">
              {fatFreeDetail}
            </p>
          ) : null}
        </div>
      </div>
    </MetricCardShell>
  )
}

export { CardBodySplit, type CardBodySplitProps, type CardBodySplitState }
