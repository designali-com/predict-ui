"use client"

import { ElementDotMark, type ElementDotMarkProps } from "@workspace/ui/predict/health/element-dot"

type Kind = NonNullable<ElementDotMarkProps["kind"]>

const nights: { y: number; kind: Kind }[] = [
  { y: 46, kind: "earlier" },
  { y: 40, kind: "earlier" },
  { y: 52, kind: "reading" },
  { y: 0, kind: "missed" },
  { y: 44, kind: "soft-edge" },
  { y: 38, kind: "reading" },
  { y: 42, kind: "last-reading" },
]

export function ElementDotChart() {
  return (
    <svg
      role="img"
      aria-label="Resting heart rate, last 7 nights. One night has no reading."
      viewBox="0 0 342 96"
      className="w-full max-w-[342px]"
    >
      <rect x={0} y={30} width={342} height={30} className="fill-brand/12" />
      {nights.map((night, index) => (
        <ElementDotMark
          key={index}
          kind={night.kind}
          cx={24 + index * 49}
          cy={night.kind === "missed" ? 45 : night.y}
        />
      ))}
      <ElementDotMark kind="not-yet" cx={24 + 7 * 49} cy={45} />
    </svg>
  )
}
