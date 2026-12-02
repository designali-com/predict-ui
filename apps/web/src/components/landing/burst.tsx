import { LandingContainer } from "./parts"

const WIDTH = 1468
const HEIGHT = 573
const ORIGIN_X = WIDTH / 2
const ORIGIN_Y = HEIGHT
const RAYS = 240

/** Small seeded PRNG (mulberry32) so the burst renders the same on server and client. */
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const round = (n: number) => Math.round(n * 10) / 10

/** Blue at the top of the fan, violet toward the horizon. */
const BLUE = [59, 130, 246]
const VIOLET = [79, 56, 230]

type Ray = { x: number; y: number; r: number; width: number; color: string; twinkle: boolean; delay: number }

const RAY_DATA: Ray[] = (() => {
  const rand = mulberry32(2706)
  return Array.from({ length: RAYS }, () => {
    // Angle from the left horizon (≈ 6°) over the top to the right horizon (≈ 174°).
    const angle = ((6 + rand() * 168) * Math.PI) / 180
    const reach = 0.3 + Math.pow(rand(), 0.7) * 0.7
    const x = ORIGIN_X - Math.cos(angle) * 620 * reach
    const y = ORIGIN_Y - Math.sin(angle) * 540 * reach
    const t = Math.abs(Math.cos(angle))
    const [r, g, b] = BLUE.map((c, i) => Math.round(c + (VIOLET[i]! - c) * t))
    return {
      x: round(x),
      y: round(y),
      r: round(1 + rand() * 1.8),
      width: round(0.5 + rand() * 0.6),
      color: `rgb(${r} ${g} ${b})`,
      twinkle: rand() < 0.35,
      delay: round(rand() * 4),
    }
  })
})()

function BurstGraphic() {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden
      focusable="false"
      className="block h-auto w-full origin-bottom motion-safe:animate-[burst-in_1.2s_ease-out_both]"
    >
      <defs>
        {/* Lines fade in from the centre: transparent at the origin, solid toward the tips. */}
        <radialGradient
          id="burst-fade"
          gradientUnits="userSpaceOnUse"
          cx={ORIGIN_X}
          cy={ORIGIN_Y}
          r={620}
        >
          <stop offset="0" stopColor="white" stopOpacity="0.05" />
          <stop offset="0.45" stopColor="white" stopOpacity="0.45" />
          <stop offset="1" stopColor="white" stopOpacity="1" />
        </radialGradient>
        <mask id="burst-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={HEIGHT}>
          <rect width={WIDTH} height={HEIGHT} fill="url(#burst-fade)" />
        </mask>
      </defs>
      <g mask="url(#burst-mask)">
        {RAY_DATA.map((ray, i) => (
          <line
            key={i}
            x1={ORIGIN_X}
            y1={ORIGIN_Y}
            x2={ray.x}
            y2={ray.y}
            stroke={ray.color}
            strokeWidth={ray.width}
            strokeOpacity={0.55}
          />
        ))}
      </g>
      <g>
        {RAY_DATA.map((ray, i) => (
          <circle
            key={i}
            cx={ray.x}
            cy={ray.y}
            r={ray.r}
            fill={ray.color}
            className={ray.twinkle ? "motion-safe:animate-pulse" : undefined}
            style={ray.twinkle ? { animationDelay: `${ray.delay}s`, animationDuration: "3s" } : undefined}
          />
        ))}
      </g>
      <style>{`@keyframes burst-in { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }`}</style>
    </svg>
  )
}

export function Burst() {
  return (
    <section className="overflow-hidden border-b border-dashed border-border">
      <LandingContainer className="flex flex-col border-x border-dashed border-border xl:px-0">
        <div className="flex justify-center py-12 md:py-[70px]">
          <p className="max-w-[1083px] text-center text-[28px] leading-[1.1] text-balance text-foreground md:text-5xl md:leading-none xl:text-[64px]">
            At Predict, we combine advanced muscle science, cutting-edge biosensor and biomarker diagnostics, and
            personalised nutrition to help people unlock their full potential.
          </p>
        </div>
        <div className="-mx-4 md:-mx-8 xl:-mx-[14px]">
          <BurstGraphic />
        </div>
      </LandingContainer>
    </section>
  )
}
