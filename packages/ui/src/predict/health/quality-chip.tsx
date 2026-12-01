import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Chip/Quality": a short, neutral note on how good a measure's data is. It is
// text, not a control. An open ring means something is missing or in doubt;
// a filled dot is information.

type QualityChipKind =
  | "no_source"
  | "stale_sync"
  | "gap"
  | "device_switch"
  | "immature_baseline"
  | "sparse"
  | "conflict"
  | "clean"

type QualityChipProps = React.ComponentProps<"span"> & {
  kind?: QualityChipKind
}

const defaultText: Record<QualityChipKind, string> = {
  no_source: "No device yet",
  stale_sync: "Not synced since 4 Nov",
  gap: "2 nights without a reading",
  device_switch: "New device",
  immature_baseline: "Learning your usual",
  sparse: "Few readings",
  conflict: "Devices disagree",
  clean: "One device, every night",
}

/** Kinds drawn with an open ring: something is missing or in doubt. */
const openKinds = new Set<QualityChipKind>(["no_source", "stale_sync", "gap", "conflict"])

function QualityChip({ kind = "no_source", className, children, ...props }: QualityChipProps) {
  const open = openKinds.has(kind)
  return (
    <span
      data-slot="quality-chip"
      data-kind={kind}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-foreground/8 px-3 py-1.5 font-app text-[13px] leading-[1.3] font-medium whitespace-nowrap text-foreground dark:border-white/10 dark:bg-white/10",
        className
      )}
      {...props}
    >
      <svg aria-hidden width={6} height={6} viewBox="0 0 6 6" className="shrink-0">
        {open ? (
          <circle cx={3} cy={3} r={2.4} className="fill-none stroke-foreground" strokeWidth={1.2} />
        ) : (
          <circle cx={3} cy={3} r={3} className="fill-foreground" />
        )}
      </svg>
      {children ?? defaultText[kind]}
    </span>
  )
}

export { QualityChip, type QualityChipKind, type QualityChipProps }
