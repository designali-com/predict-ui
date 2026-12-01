"use client"

import {
  BarsGlyph,
  ChangeGlyph,
  DailyScoreGlyph,
  LineDotsGlyph,
  ProgressGlyph,
  RangeDotsGlyph,
  StackGlyph,
} from "@workspace/ui/predict/app/metric-charts"

const glyphs = [
  { label: "Resting heart rate", glyph: <RangeDotsGlyph values={[0.4, 0.6, 0.5, 0.7, 0.45, 0.3]} /> },
  { label: "Walking average", glyph: <LineDotsGlyph values={[0.2, 0.35, 0.3, 0.5, 0.7]} /> },
  { label: "Hourly heart rate", glyph: <BarsGlyph values={[0.3, 0.5, 0.4, 0.7, 0.6, 0.9, 0.5, 0.8, 1]} /> },
  { label: "Time asleep", glyph: <ProgressGlyph value={0.8} usual={0.7} /> },
  { label: "Breathing rate", glyph: <StackGlyph columns={[1, 3, 4, 2]} /> },
  { label: "Wrist temperature", glyph: <ChangeGlyph values={[-0.2, 0.3, 0.1, -0.4, 0.8]} /> },
  { label: "Daily score", glyph: <DailyScoreGlyph current={4} outside={[1]} /> },
]

export function MetricChartsGlyphs() {
  return (
    <ul className="grid w-[380px] max-w-full grid-cols-2 gap-2 font-app">
      {glyphs.map((item) => (
        <li key={item.label} className="flex items-center gap-3 rounded-[24px] bg-lavender px-3 py-3">
          {item.glyph}
          <span className="text-[13px] leading-tight text-foreground">{item.label}</span>
        </li>
      ))}
    </ul>
  )
}
