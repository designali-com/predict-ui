import * as React from "react"
import { cn } from "cn"

import { PersonAvatar } from "./person-avatar"

// The top of Today, Twin and Family: a greeting, the dial ring with its days
// (or people) on it, and the glowing body. Laid out on the 402px phone.

const SCREEN_WIDTH = 402
/** The ring: a 503px circle whose top edge sits at y = 153. */
const RING = { size: 503, left: -50, top: 152.75 }
const RING_RADIUS = 251.5
const CENTER = { x: RING.left + RING.size / 2, y: RING.top + RING.size / 2 }
/** One step along the ring, in degrees (a day on Today). */
const STEP = 16

/** Rounded so the server and the browser print the same number. */
const round = (n: number) => Math.round(n * 1000) / 1000

/** Position on the ring, `angle` degrees clockwise from the top. */
function pointOnRing(angle: number) {
  const radians = (angle * Math.PI) / 180
  return {
    x: round(CENTER.x + RING_RADIUS * Math.sin(radians)),
    y: round(CENTER.y - RING_RADIUS * Math.cos(radians)),
  }
}

/** The ring with its ticks, violet at the top fading out by the middle. */
function DialRing({ className, ...props }: React.ComponentProps<"svg">) {
  const id = React.useId()
  const ticks = Array.from({ length: 96 }, (_, index) => (index * 360) / 96)
  const c = RING.size / 2
  return (
    <svg
      aria-hidden="true"
      data-slot="dial-ring"
      width={RING.size}
      height={RING.size}
      viewBox={`0 0 ${RING.size} ${RING.size}`}
      className={cn("pointer-events-none absolute", className)}
      style={{ left: RING.left, top: RING.top }}
      fill="none"
      {...props}
    >
      <defs>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2={RING.size * 0.75} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--brand)" />
          <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id}-fade)`} strokeLinecap="round">
        <circle cx={c} cy={c} r={RING_RADIUS - 1} strokeWidth={2} />
        {ticks.map((angle) => {
          const radians = (angle * Math.PI) / 180
          const [inner, outer] = [RING_RADIUS - 50, RING_RADIUS - 24]
          return (
            <line
              key={angle}
              x1={round(c + inner * Math.sin(radians))}
              y1={round(c - inner * Math.cos(radians))}
              x2={round(c + outer * Math.sin(radians))}
              y2={round(c - outer * Math.cos(radians))}
              strokeWidth={1}
            />
          )
        })}
      </g>
    </svg>
  )
}

/**
 * Anything centred on the ring at `step` (× 16°, 0 is the top). Off-centre
 * markers tilt with the ring, as the days do.
 */
function DialMarker({
  step,
  tilt = true,
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & { step: number; tilt?: boolean }) {
  const { x, y } = pointOnRing(step * STEP)
  return (
    <div
      data-slot="dial-marker"
      className={cn("absolute -translate-x-1/2 -translate-y-1/2", className)}
      style={{ left: x, top: y, rotate: tilt ? `${step * STEP}deg` : undefined, ...style }}
      {...props}
    />
  )
}

/** A day on the ring: the selected one is a 46px violet disc, the rest pale 40px discs. */
function DialDay({
  step,
  label,
  selected = false,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & {
  step: number
  label: string
  selected?: boolean
}) {
  const { x, y } = pointOnRing(step * STEP)
  return (
    <button
      type="button"
      data-slot="dial-day"
      aria-pressed={selected}
      className={cn(
        "absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-medium outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
        selected
          ? "size-[46px] bg-brand text-[17px] text-white"
          : "size-10 border border-[#e2e2e2] bg-background text-sm text-foreground opacity-35",
        className
      )}
      style={{ left: x, top: y, rotate: `${step * STEP}deg` }}
      {...props}
    >
      {label}
    </button>
  )
}

/** The short violet bar above the selected day. */
function DialNotch({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="dial-notch"
      className={cn("absolute top-[118px] left-[194.5px] h-1 w-3.5 rounded-full bg-brand", className)}
      {...props}
    />
  )
}

/** The glowing body: the render twice, once blurred behind for the glow. */
function BodyFigure({
  src,
  className,
  ...props
}: React.ComponentProps<"div"> & { src: string }) {
  const image = (
    <img
      alt=""
      src={src}
      className="absolute top-0 left-[-35.07%] h-[178.51%] w-[169.94%] max-w-none"
      draggable={false}
    />
  )
  return (
    <div
      aria-hidden="true"
      data-slot="body-figure"
      className={cn("pointer-events-none absolute top-[240px] left-[-38px] h-[684px] w-[479px]", className)}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden opacity-50 blur-[25px]">{image}</div>
      <div className="absolute inset-0 overflow-hidden">{image}</div>
    </div>
  )
}

type BodyHeroProps = React.ComponentProps<"div"> & {
  /** The body render. */
  src?: string
  /** Days or people on the ring: `DialDay`, `DialMarker`. */
  dial?: React.ReactNode
  /** Draw the notch over the top of the ring. */
  notch?: boolean
}

/** Ring, days and body, filling the top of the screen. Put cards in `children`. */
function BodyHero({ src, dial, notch = true, className, children, ...props }: BodyHeroProps) {
  return (
    <div
      data-slot="body-hero"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={{ width: SCREEN_WIDTH }}
      {...props}
    >
      {src ? <BodyFigure src={src} /> : null}
      <DialRing />
      {notch ? <DialNotch /> : null}
      <div className="pointer-events-auto">{dial}</div>
      {children}
    </div>
  )
}

/** The Today week around a selected day, as the ring shows it. */
function DialWeek({ days, selected }: { days: string[]; selected: number }) {
  return (
    <>
      {days.map((label, index) => (
        <DialDay key={index} step={index - selected} label={label} selected={index === selected} />
      ))}
    </>
  )
}

/** "Good Morning, / Rohan" with the profile photo, at the top of main screens. */
function Greeting({
  greeting = "Good Morning,",
  name,
  avatarSrc,
  avatar,
  className,
  ...props
}: React.ComponentProps<"header"> & {
  greeting?: React.ReactNode
  name: string
  avatarSrc?: string
  /** Replace the photo, for example with a lavender initial. */
  avatar?: React.ReactNode
}) {
  return (
    <header
      data-slot="greeting"
      className={cn("relative z-20 flex items-start justify-between px-[47px] pt-[51px]", className)}
      {...props}
    >
      <div className="flex flex-col">
        <p className="text-base leading-[1.2] text-foreground">{greeting}</p>
        <p className="-mt-1 text-[36px] leading-[1.2] text-foreground">{name}</p>
      </div>
      {avatar ?? <PersonAvatar name={name} src={avatarSrc} size="lg" ring />}
    </header>
  )
}

export {
  BodyFigure,
  BodyHero,
  DialDay,
  DialMarker,
  DialNotch,
  DialRing,
  DialWeek,
  Greeting,
  pointOnRing,
  type BodyHeroProps,
}
