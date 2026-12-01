import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { Greeting } from "@workspace/ui/predict/app/body-hero"
import { AppChip } from "@workspace/ui/predict/app/indicators"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"
import { PodMenu, QuickLogDock } from "./parts"

export const title = "Pod over a white page"

const C = { x: 142.5, y: 140 }
const round = (n: number) => Math.round(n * 1000) / 1000
const at = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180
  return { x: round(C.x + r * Math.sin(a)), y: round(C.y - r * Math.cos(a)) }
}

/** The Twin age clock: violet arcs, a dotted ring, faint ticks and the hands. */
function TwinClock() {
  const arcs = Array.from({ length: 10 }, (_, i) => i * 36)
  const ticks = Array.from({ length: 90 }, (_, i) => i * 4)
  const arcPath = (start: number, end: number, r: number) => {
    const a = at(r, start)
    const b = at(r, end)
    return `M${a.x} ${a.y} A${r} ${r} 0 0 1 ${b.x} ${b.y}`
  }
  return (
    <div className="absolute top-[140px] left-1/2 h-[301px] w-[285px] -translate-x-1/2">
      <svg aria-hidden="true" width={285} height={280} viewBox="0 0 285 280" fill="none" className="absolute inset-x-0 top-0">
        {arcs.map((start) => (
          <path
            key={start}
            d={arcPath(start - 12, start + 12, 128)}
            stroke="var(--brand)"
            strokeWidth={20}
            strokeLinecap="round"
          />
        ))}
        <circle cx={C.x} cy={C.y} r={108} stroke="currentColor" strokeWidth={3.5} strokeDasharray="0 10.6" strokeLinecap="round" />
        {ticks.map((deg) => {
          const a = at(62, deg)
          const b = at(96, deg)
          return <line key={deg} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="currentColor" strokeOpacity={0.14} strokeWidth={0.8} />
        })}
        <line x1={C.x} y1={C.y} x2={12} y2={140.8} stroke="var(--brand)" strokeWidth={4} strokeLinecap="round" />
        <line x1={C.x} y1={C.y} x2={139} y2={89.5} stroke="var(--brand)" strokeWidth={8} strokeLinecap="round" />
        <line x1={C.x} y1={C.y} x2={232} y2={204} stroke="var(--brand)" strokeWidth={4} strokeDasharray="8 6" strokeLinecap="round" />
        <circle cx={C.x} cy={C.y} r={11.4} fill="var(--brand)" />
      </svg>
      <p className="absolute top-[198px] left-1/2 -translate-x-1/2 text-[13px]">38/44</p>
      <span className="absolute top-[217px] left-1/2 -translate-x-1/2 rounded-full bg-[#5200a0] px-1.5 py-1 text-[6.4px] leading-none font-medium text-white">
        -7 YEARS
      </span>
      <p className="absolute top-[270px] left-1/2 -translate-x-1/2 text-[26px] leading-none">76.8%</p>
    </div>
  )
}

const systems = ["Heart", "Immune", "Bones", "Brain"]

// Figma 1012:5626: the quick log pod open over Twin, a white page: the pod stays readable without the body behind it.
export default function PodOverAWhitePage() {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
      <TwinClock />
      <p className="absolute top-[463px] left-1/2 w-[270px] -translate-x-1/2 text-center text-xl">
        3.6 years younger than your calendar age
      </p>
      <AppChip className="absolute top-[533px] left-1/2 h-8 -translate-x-1/2 px-3.5 text-xs font-normal text-foreground">
        0.87× ageing pace
      </AppChip>
      <div
        role="tablist"
        aria-label="Body systems"
        className="absolute top-[591px] left-[46px] flex h-10 w-[311px] items-center gap-1 overflow-hidden rounded-full border border-[#dedede] bg-background px-[3px] dark:border-white/15"
      >
        {systems.map((system, index) => (
          <button
            key={system}
            type="button"
            role="tab"
            aria-selected={index === 0}
            className={
              index === 0
                ? "h-[31px] rounded-full bg-brand px-5 text-sm text-white"
                : "h-[31px] rounded-full px-5 text-sm text-foreground/60"
            }
          >
            {system}
          </button>
        ))}
      </div>
      <section className="absolute top-[641px] left-[11px] h-[576px] w-[381px] overflow-hidden rounded-[40px] bg-lavender/20 p-[30px] shadow-surface">
        <h2 className="text-[21px] leading-6">Heart and blood vessels</h2>
        <p className="mt-3 text-xs">2 results here are above range.</p>
      </section>
      <PodMenu tone="light" />
      <QuickLogDock active="twin" tone="lavender" logOpen />
    </Screen>
  )
}
