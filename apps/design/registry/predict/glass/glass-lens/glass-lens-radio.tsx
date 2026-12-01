"use client"

import { useState } from "react"

import { GlassLens } from "@workspace/ui/components/liquid-glass/glass-lens"

const units = ["mg/dL", "mmol/L", "µmol/L"]

export function GlassLensRadio() {
  const [unit, setUnit] = useState(units[0] ?? null)

  return (
    <div
      role="radiogroup"
      aria-label="Unit"
      data-glass-host=""
      className="relative isolate inline-flex gap-1 rounded-full bg-foreground/5 p-1"
    >
      <GlassLens value={unit} />
      {units.map((option) => {
        const selected = option === unit
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => setUnit(option)}
            className="relative h-9 cursor-pointer rounded-full px-4 text-sm font-medium text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring aria-checked:text-primary-foreground"
          >
            {selected && (
              <span
                aria-hidden
                data-glass-highlight=""
                className="absolute inset-0 rounded-full bg-primary [[data-glass-moving]_&]:opacity-0"
              />
            )}
            <span className="relative z-20">{option}</span>
          </button>
        )
      })}
    </div>
  )
}
