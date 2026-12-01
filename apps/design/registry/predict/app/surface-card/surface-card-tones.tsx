"use client"

import {
  SurfaceCard,
  SurfaceCardDescription,
  SurfaceCardHeader,
  SurfaceCardTitle,
} from "@workspace/ui/predict/app/surface-card"

const tones = [
  { tone: "glow", title: "Glow", text: "Lists and groups." },
  { tone: "lavender", title: "Lavender", text: "Examples and highlights." },
  { tone: "white", title: "White", text: "A step inside a page." },
  { tone: "dark", title: "Dark", text: "Over the body image." },
] as const

export function SurfaceCardTones() {
  return (
    <div className="grid w-full max-w-2xl gap-4 font-app sm:grid-cols-2">
      {tones.map(({ tone, title, text }) => (
        <SurfaceCard key={tone} tone={tone}>
          <SurfaceCardHeader>
            <SurfaceCardTitle size="sm">{title}</SurfaceCardTitle>
            <SurfaceCardDescription>{text}</SurfaceCardDescription>
          </SurfaceCardHeader>
        </SurfaceCard>
      ))}
    </div>
  )
}
