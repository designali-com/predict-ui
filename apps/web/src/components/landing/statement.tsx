import Link from "next/link"

import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

import { LandingContainer } from "./parts"

/* ------------------------------------------------------------------------------------------------
 * The dotted wave: a ribbon that snakes away from the viewer in three legs (front → right turn →
 * middle → left turn → back → right turn → fading tail). Every dot hangs a fading stem. Drawn in a
 * 1400×590 box, matching the Figma raster it replaces.
 * ---------------------------------------------------------------------------------------------- */

type Pt = { x: number; y: number; d: number }

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const gauss = (x: number, mu: number, sl: number, sr: number) => {
  const s = x < mu ? sl : sr
  return Math.exp(-(((x - mu) / s) ** 2))
}

/** A straight leg with a small "signal" bump, sampled every pixel. */
function leg(x0: number, y0: number, x1: number, y1: number, d0: number, d1: number, bump: (x: number) => number) {
  const n = Math.ceil(Math.abs(x1 - x0))
  const out: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const x = lerp(x0, x1, t)
    out.push({ x, y: lerp(y0, y1, t) + bump(x), d: lerp(d0, d1, t) })
  }
  return out
}

/** Half an ellipse joining two legs; `side` 1 bulges right, -1 bulges left. Goes bottom → top. */
function turn(cx: number, cy: number, rx: number, ry: number, side: 1 | -1, d0: number, d1: number) {
  const out: Pt[] = []
  const n = 40
  for (let i = 1; i < n; i++) {
    const a = Math.PI / 2 - (Math.PI * i) / n // +90° (bottom) → -90° (top)
    out.push({ x: cx + side * rx * Math.cos(a), y: cy + ry * Math.sin(a), d: lerp(d0, d1, i / n) })
  }
  return out
}

const centerline: Pt[] = [
  // Front leg, left → right, with the dip of the muscle signal.
  ...leg(177, 388, 1215, 283, 0, 0.9, (x) => 30 * gauss(x, 662, 45, 50)),
  ...turn(1215, 274.5, 14, 8.5, 1, 0.9, 1),
  // Middle leg, right → left, with a small rise.
  ...leg(1215, 266, 285, 183, 1, 1.9, (x) => -8 * gauss(x, 675, 30, 22)),
  ...turn(285, 175.5, 13, 7.5, -1, 1.9, 2),
  // Back leg, left → right.
  ...leg(285, 168, 1110, 108, 2, 2.5, () => 0),
  ...turn(1110, 102, 14, 6, 1, 2.5, 2.7),
  // Tail, fading out to the left.
  ...leg(1110, 96, 800, 80, 2.7, 3, () => 0),
]

type Dot = { x: number; y: number; r: number; color: string; opacity: number; stem: number; stemOpacity: number }

const FRONT = [44, 88, 255] as const // #2c58ff
const BACK = [150, 190, 245] as const // #96bef5

function buildDots(): Dot[] {
  const dots: Dot[] = []
  let acc = Infinity
  for (let i = 0; i < centerline.length; i++) {
    const p = centerline[i]!
    const prev = centerline[i - 1]
    if (prev) acc += Math.hypot(p.x - prev.x, p.y - prev.y)
    const spacing = 11.4 - 0.75 * p.d
    if (acc < spacing) continue
    acc = 0
    const k = Math.min(1, p.d / 2.2)
    const rgb = FRONT.map((c, j) => Math.round(lerp(c, BACK[j]!, k)))
    const opacity = p.d <= 1 ? 1 : p.d <= 2 ? 1 - 0.25 * (p.d - 1) : Math.max(0, 0.75 * (1 - (p.d - 2) ** 1.5))
    dots.push({
      x: +p.x.toFixed(1),
      y: +p.y.toFixed(1),
      r: +(2.3 - 0.3 * p.d).toFixed(2),
      color: `rgb(${rgb.join(" ")})`,
      opacity: +opacity.toFixed(2),
      stem: Math.round(330 - 60 * p.d),
      stemOpacity: +(opacity * (0.8 - 0.15 * p.d)).toFixed(2),
    })
  }
  return dots
}

const DOTS = buildDots()

const WAVE_CSS = `
@media (prefers-reduced-motion: no-preference) {
  .statement-wave-pt { animation: statement-wave-bob 5.6s ease-in-out infinite; }
}
@keyframes statement-wave-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-7px); }
}
`

function MuscleWave({ className }: { className?: string }) {
  // Back dots first so the front leg (and its stems) sit on top.
  const ordered = DOTS.map((dot, i) => ({ dot, i })).reverse()
  return (
    <svg viewBox="0 0 1400 590" className={className} aria-hidden focusable="false">
      <style>{WAVE_CSS}</style>
      <defs>
        <linearGradient id="statement-wave-stem" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a78ff" />
          <stop offset="1" stopColor="#5a78ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {ordered.map(({ dot, i }) => (
        <g key={i} className="statement-wave-pt" style={{ animationDelay: `${(-i * 0.05).toFixed(2)}s` }}>
          <rect
            x={dot.x - 0.4}
            y={dot.y}
            width={0.8}
            height={dot.stem}
            fill="url(#statement-wave-stem)"
            opacity={dot.stemOpacity}
          />
          <circle cx={dot.x} cy={dot.y} r={dot.r} fill={dot.color} opacity={dot.opacity} />
        </g>
      ))}
    </svg>
  )
}

/* ---------------------------------------------------------------------------------------------- */

export function Statement() {
  return (
    <section
      aria-labelledby="statement-heading"
      className="relative overflow-hidden border-b border-dashed border-border text-foreground"
    >
      <LandingContainer className="pt-16 pb-12 md:pt-[105px] lg:pb-0">
        <div className="relative lg:h-[809px]">
          <h2
            id="statement-heading"
            className="relative z-10 max-w-[1083px] text-[32px] leading-[1.05] font-normal tracking-[-0.01em] sm:text-5xl lg:text-[64px] lg:leading-none"
          >
            At Predict, we combine advanced muscle science, cutting-edge biosensor and biomarker diagnostics, and
            personalised nutrition to help people unlock their full potential.
          </h2>

          <div className="pointer-events-none relative mt-10 -mr-4 aspect-[1400/590] md:-mr-8 lg:absolute lg:top-[338px] lg:left-[185px] lg:mt-0 lg:mr-0 lg:h-[592px] lg:w-[1408px] lg:aspect-auto">
            <MuscleWave className="size-full" />
          </div>

          <div className="relative z-10 mt-8 flex w-full max-w-[358px] flex-col gap-8 lg:absolute lg:top-[598px] lg:left-0 lg:mt-0 lg:gap-[43px]">
            <p className="max-w-[332px] text-[14.2px] leading-[19.9px] tracking-[-0.01em] text-subtle">
              Measure muscle endurance with the Predict+ assessment, then track it every day with Predict X and the
              Predict app.
            </p>
            <div>
              <Link
                href="#muscle-age-test"
                className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "px-6 text-sm")}
              >
                Know your muscle Age
              </Link>
            </div>
          </div>
        </div>
      </LandingContainer>
    </section>
  )
}
