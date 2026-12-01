"use client"

import * as React from "react"
import { X } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { ReportCheck } from "@workspace/ui/predict/app/report"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CardHeading, TwinCard, TwinPage } from "./parts"

export const title = "Whose report is this"

const OWNERS = [
  { value: "mine", title: "It is mine", description: "The name is printed another way." },
  {
    value: "family",
    title: "Someone in my family",
    description: "It stays in your account, marked as theirs, until they answer. If they decline, it is deleted.",
  },
  { value: "delete", title: "Delete it", description: "Nothing from it is kept." },
]

// Figma 1211:11248: the name on a report is not Rohan's. He picks whose it is
// (Someone in my family is selected) before anything is saved.
export default function WhoseReportIsThis() {
  const [owner, setOwner] = React.useState("family")
  return (
    <TwinPage>
      <TwinCard>
        <CardHeading
          title="Whose report is this?"
          line="The name on it is not Rohan. Nothing is saved yet."
          action={
            <button
              type="button"
              aria-label="Close"
              className="-m-2.5 flex size-11 shrink-0 items-center justify-center rounded-full outline-none hover:bg-lavender/40 focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              <X className="size-6" strokeWidth={1.5} />
            </button>
          }
        />
        <div className="flex w-full flex-col gap-[9px]">
          {OWNERS.map((option) => {
            const selected = owner === option.value
            return (
              <ReportCheck
                  key={option.value}
                  title={option.title}
                  description={option.description}
                  onClick={() => setOwner(option.value)}
                  className={cn("py-[18px]", selected && "border-2 border-brand dark:border-primary")}
                />
            )
          })}
        </div>
        <p className="text-sm leading-[1.25] text-subtle">Add someone’s report only if they agree to it.</p>
        <PredictButton block>Continue</PredictButton>
      </TwinCard>
    </TwinPage>
  )
}
