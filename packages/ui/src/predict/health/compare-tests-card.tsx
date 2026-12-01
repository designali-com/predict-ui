import * as React from "react"

import { severityInk, severityWord, type MarkerSeverity } from "@workspace/ui/predict/health/marker-range-chart"
import { cn } from "@workspace/ui/lib/utils"

// "Card/Compare tests": two results of one marker side by side. A difference is
// worked out only when the lab and unit match. A refused comparison still shows
// each result with its own lab range and severity word.

type CompareTestsMatch = "lab-and-unit-match" | "differs-no-difference" | "method-unknown-refused"

type CompareTestsReading = {
  value: string
  unit: string
  date: string
  /** "Lab range 2.0 to 4.1". */
  range: string
  lab: string
  severity: MarkerSeverity
}

type CompareTestsCardProps = Omit<React.ComponentProps<"section">, "children" | "title"> & {
  match?: CompareTestsMatch
  /** The marker, "LDL cholesterol". */
  name?: React.ReactNode
  earlier?: CompareTestsReading
  latest?: CompareTestsReading
  /** The sentence under the pair. Each match has its own default. */
  summary?: React.ReactNode
}

const examples: Record<CompareTestsMatch, { earlier: CompareTestsReading; latest: CompareTestsReading; summary: string }> = {
  "lab-and-unit-match": {
    earlier: { value: "3.80", unit: "mmol/L", date: "12 Mar", range: "Lab range 2.0 to 4.1", lab: "City Lab", severity: "normal" },
    latest: { value: "3.40", unit: "mmol/L", date: "12 Nov", range: "Lab range 2.0 to 4.1", lab: "City Lab", severity: "normal" },
    summary: "0.40 mmol/L lower than on 12 Mar, 8 months apart, same lab and unit.",
  },
  "differs-no-difference": {
    earlier: { value: "3.80", unit: "mmol/L", date: "12 Mar", range: "Lab range up to 3.00", lab: "Lab A", severity: "mild" },
    latest: { value: "3.40", unit: "mmol/L", date: "12 Nov", range: "Lab range up to 3.40", lab: "Lab B", severity: "normal" },
    summary: "Different labs, so no difference is shown. Ask either lab for its method to compare them.",
  },
  "method-unknown-refused": {
    earlier: { value: "3.80", unit: "mmol/L", date: "12 Mar", range: "Lab range up to 3.40", lab: "Lab B", severity: "mild" },
    latest: { value: "3.40", unit: "mmol/L", date: "12 Nov", range: "Lab range up to 3.40", lab: "Lab B", severity: "normal" },
    summary: "The method for March isn’t known, so these two aren’t compared. Ask the lab for the March method.",
  },
}

function CompareReading({ title, reading }: { title: string; reading: CompareTestsReading }) {
  return (
    <div
      data-slot="compare-reading"
      className="flex min-w-0 flex-1 flex-col gap-0.5 rounded-[14px] border border-foreground/8 px-4 py-3 dark:border-white/10"
    >
      <p className="text-[12px] leading-[1.2] font-medium tracking-[0.02em] text-subtle">{title}</p>
      <p className="font-medium tracking-[-0.01em]">
        <span className="text-[20px] leading-[1.1] tabular-nums">{reading.value}</span>{" "}
        <span className="text-[13px] leading-[1.3] font-normal tracking-normal text-subtle">{reading.unit}</span>
      </p>
      <p className="text-[13px] leading-[1.3] text-subtle">{reading.date}</p>
      <p className="text-[13px] leading-[1.3] text-subtle">
        {reading.range}, {reading.lab}
      </p>
      <p className={cn("text-[13px] leading-[1.3] font-medium", severityInk[reading.severity])}>
        {severityWord[reading.severity]}
      </p>
    </div>
  )
}

function CompareTestsCard({
  match = "lab-and-unit-match",
  name = "LDL cholesterol",
  earlier,
  latest,
  summary,
  className,
  ...props
}: CompareTestsCardProps) {
  const ex = examples[match]
  return (
    <section
      data-slot="compare-tests-card"
      data-match={match}
      className={cn(
        "flex w-full max-w-[382px] flex-col items-start gap-4 rounded-[20px] border border-white/90 bg-lavender p-5 font-app text-foreground dark:border-white/10",
        className
      )}
      {...props}
    >
      <h3 className="w-full text-[17px] leading-[1.25] font-medium tracking-[-0.005em]">{name}</h3>
      <div className="flex w-full items-start gap-3">
        <CompareReading title="Earlier" reading={earlier ?? ex.earlier} />
        <CompareReading title="Latest" reading={latest ?? ex.latest} />
      </div>
      <p className="w-full text-[15px] leading-[1.35]">{summary ?? ex.summary}</p>
    </section>
  )
}

export {
  CompareTestsCard,
  type CompareTestsCardProps,
  type CompareTestsMatch,
  type CompareTestsReading,
}
