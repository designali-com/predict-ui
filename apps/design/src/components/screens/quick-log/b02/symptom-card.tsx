"use client"

import * as React from "react"
import { Thermometer } from "lucide-react"

import { Screen } from "../../screen"
import { AgeChips, LogPod, PodHeader, PodPill, QuickLogDock, TodayHero } from "./parts"

export const title = "Symptom card"

const symptoms = ["Headache", "Nausea", "Tiredness", "Cramps"]

// Figma 1096:6927: the symptom card in the pod, Tiredness picked, with the 112 emergency line.
export default function SymptomCard() {
  const [picked, setPicked] = React.useState("Tiredness")
  return (
    <Screen>
      <TodayHero />
      <AgeChips top={372} />
      <LogPod tone="dark" aria-label="Log a symptom" className="bottom-[94px] p-[30px]">
        <PodHeader icon={Thermometer} title="Symptom" />
        <div className="grid grid-cols-2 gap-2">
          {symptoms.map((symptom) => {
            const selected = picked === symptom
            return (
              <PodPill
                key={symptom}
                aria-pressed={selected}
                onClick={() => setPicked(symptom)}
                className={
                  selected
                    ? "h-12 justify-center border-white/24 bg-white/94 font-medium text-brand"
                    : "h-12 justify-center border-white/24 bg-white/12 font-medium"
                }
              >
                {symptom}
              </PodPill>
            )
          })}
        </div>
        <a
          href="tel:112"
          className="flex h-11 items-center justify-center text-[15px] leading-[1.2] font-medium underline underline-offset-2"
        >
          If this is an emergency, call 112.
        </a>
      </LogPod>
      <QuickLogDock tone="lavender" logOpen />
    </Screen>
  )
}
