"use client"

import * as React from "react"

import { AppTabs, AppTabsList, AppTabsTrigger } from "@workspace/ui/predict/app/app-glass"

import { CardHeading, CardRow, TwinCard, TwinPage } from "./parts"

export const title = "System: heart"

const SYSTEMS = ["Immune", "Heart", "Bones", "Brain"]

const MARKERS = [
  { name: "LDL", line: "Above your lab’s range", value: "102 mg/dL", attention: true },
  { name: "HDL", line: "In your lab’s range", value: "54 mg/dL" },
  { name: "Triglycerides", line: "In your lab’s range", value: "118 mg/dL" },
]

// Figma 1211:11034: the Heart system page. Glass tabs for the body systems with
// Heart selected, the heart render, and its three markers with LDL above range.
export default function SystemHeart() {
  const [system, setSystem] = React.useState("Heart")
  return (
    <TwinPage
      statusBar={false}
      contentTop={190}
      header={
        <AppTabs
          value={system}
          onValueChange={(next) => setSystem(next as string)}
          className="absolute top-[139px] left-[46px] z-20 w-[311px] gap-0"
        >
          <AppTabsList aria-label="Body systems" className="w-full justify-start gap-1 overflow-hidden">
            {SYSTEMS.map((name) => (
              <AppTabsTrigger key={name} value={name} className="h-[31px] flex-none px-5">
                {name}
              </AppTabsTrigger>
            ))}
          </AppTabsList>
        </AppTabs>
      }
    >
      <TwinCard innerClassName="gap-6">
        <CardHeading title="Heart and blood vessels" line="3 markers, 1 above" tone="brand" />
        <div className="flex h-[244px] w-full items-center justify-center rounded-[40px] border border-brand/20 dark:border-white/15">
          <div className="relative size-[222px]">
            <img src="/app/twin/b02/heart.png" alt="The heart" className="size-full object-cover" />
            <span aria-hidden className="absolute inset-0 bg-brand mix-blend-color" />
          </div>
        </div>
        {MARKERS.map((marker) => (
          <CardRow
            key={marker.name}
            title={marker.name}
            line={marker.line}
            attention={marker.attention}
            value={marker.value}
          />
        ))}
      </TwinCard>
    </TwinPage>
  )
}
