"use client"

import * as React from "react"

import { ReportCheck } from "@workspace/ui/predict/app/report"

export function ReportChecks() {
  const [fixed, setFixed] = React.useState(false)
  return (
    <div className="flex w-[370px] max-w-full flex-col gap-2 font-app">
      <ReportCheck title="24 markers read" description="From City Labs, 24 Nov" />
      <ReportCheck title="Date of the test" description="Tue 24 Nov, 8:10 am" />
      <ReportCheck
        attention={!fixed}
        title={fixed ? "Unit fixed" : "Check one unit"}
        description={fixed ? "Vitamin D is in ng/mL" : "Vitamin D looks like nmol/L. Press to fix."}
        onClick={() => setFixed((value) => !value)}
      />
    </div>
  )
}
