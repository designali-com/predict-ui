"use client"

import { ReportNote } from "@workspace/ui/predict/app/report"

export function ReportNoteDemo() {
  return (
    <div className="flex w-[370px] max-w-full flex-col gap-2 font-app">
      <ReportNote title="What it is">LDL carries cholesterol to your arteries. Lower is better.</ReportNote>
      <ReportNote title="What moves it">Fibre, movement and sleep bring it down. So can medicine.</ReportNote>
    </div>
  )
}
