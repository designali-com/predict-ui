import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Chart/Change from zero": each night as a stem from your usual (the zero
// line) up or down to that night's change, such as wrist temperature. The
// newest night sits in a halo.

type ChangeFromZeroRange = 7 | 30 | 90
type ChangeFromZeroFill =
  /** Every night has a change. */
  | "filled"
  /** No usual yet: the nights so far are small dots, with a count. */
  | "learning"
  /** The last nights have not synced. */
  | "not-synced"
  /** A new device: earlier stems go grey, the new device's nights are dots behind a post. */
  | "device-changed"

type ChangeFromZeroProps = Omit<React.ComponentProps<"div">, "children"> & {
  range?: ChangeFromZeroRange
  fill?: ChangeFromZeroFill
  /** One change per night, oldest first. `null` is a night with no change. */
  values?: (number | null)[]
  /** The value at the top and bottom of the scale. */
  scale?: number
  unit?: string
  /** `learning`: nights recorded so far, and nights needed for a usual. */
  nightsSoFar?: number
  nightsNeeded?: number
  /** `not-synced`: nights not synced at the end. */
  unsynced?: number
  /** `device-changed`: nights from the new device, and nights still to go. */
  newDeviceNights?: number
  nightsToGo?: number
  deviceLabel?: string
  zeroLabel?: string
  startLabel?: string
  endLabel?: string
  /** Replaces the note at the bottom right. */
  note?: React.ReactNode
}

const axisLabels: Record<ChangeFromZeroRange, [string, string]> = {
  7: ["Mon 16", "Sun 22 Nov"],
  30: ["24 Oct", "22 Nov"],
  90: ["25 Aug", "22 Nov"],
}

/** Sample nightly changes, in °C. */
function sampleChanges(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const v =
      0.22 * Math.sin(i * 2.4 + 1) +
      0.16 * Math.cos(i * 0.9 + 0.5) +
      0.05 * Math.sin(i * 7.1)
    return Math.round(Math.max(-0.42, Math.min(0.45, v)) * 100) / 100
  })
}

const W = 342
const ZERO = 72
const text = "fill-subtle text-[13px]"
const signed = (value: number) =>
  `${value > 0 ? "+" : value < 0 ? "−" : "±"}${Math.abs(value).toFixed(1)}`
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`

function ChangeFromZero({
  range = 7,
  fill = "filled",
  values: valuesProp,
  scale = 0.5,
  unit = "°C",
  nightsSoFar = 4,
  nightsNeeded = 28,
  unsynced = 4,
  newDeviceNights = 2,
  nightsToGo = 1,
  deviceLabel = "New watch",
  zeroLabel = "Your usual",
  startLabel,
  endLabel,
  note,
  className,
  "aria-label": ariaLabel,
  ...props
}: ChangeFromZeroProps) {
  const values = React.useMemo<(number | null)[]>(() => {
    const base: (number | null)[] = valuesProp ?? sampleChanges(range)
    if (valuesProp) return base
    if (fill === "not-synced")
      return base.map((v, i) => (i >= base.length - unsynced ? null : v))
    return base
  }, [valuesProp, range, fill, unsynced])
  const count = values.length
  const x = (i: number) => 60 + (i * 270) / Math.max(1, count - 1)
  const y = (value: number) => ZERO - (value / scale) * 48
  const stem = range === 7 ? 2 : range === 30 ? 1.5 : 1
  const head = range === 7 ? 3 : range === 30 ? 2.5 : 2
  const [start, end] = [
    startLabel ?? axisLabels[range][0],
    endLabel ?? axisLabels[range][1],
  ]

  const learning = fill === "learning"
  const deviceChanged = fill === "device-changed"
  const firstNew = count - newDeviceNights
  const post = deviceChanged
    ? Math.round((x(firstNew - 1) + x(firstNew)) / 2)
    : W
  const newest =
    learning || deviceChanged
      ? count - 1
      : values.reduce<number>((last, v, i) => (v !== null ? i : last), -1)

  const halo = (cx: number, cy: number, dot: "head" | "not-yet") => (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={7.25}
        className="fill-foreground/5 stroke-subtle"
        strokeWidth={1.5}
      />
      {dot === "head" ? (
        <circle cx={cx} cy={cy} r={3} className="fill-foreground" />
      ) : (
        <circle cx={cx} cy={cy} r={2} className="fill-subtle" />
      )}
    </g>
  )

  // Nights drawn as "not yet" dots on the zero level.
  const dotNights: number[] = learning
    ? range === 90
      ? [count - 1]
      : Array.from({ length: nightsSoFar }, (_, k) => count - nightsSoFar + k)
    : deviceChanged
      ? range === 90
        ? [count - 1]
        : Array.from({ length: newDeviceNights }, (_, k) => firstNew + k)
      : []

  const bottomNote =
    note ??
    (learning
      ? `Learning: ${plural(nightsNeeded - nightsSoFar, "more night")}`
      : fill === "not-synced"
        ? `${plural(unsynced, "night")} not synced`
        : deviceChanged
          ? `Learning: ${plural(nightsToGo, "more night")}`
          : null)

  const last = newest >= 0 ? values[newest] : null
  const label =
    ariaLabel ??
    (learning
      ? `Learning your usual: ${nightsSoFar} of ${nightsNeeded} nights.`
      : deviceChanged
        ? `${deviceLabel}. ${plural(nightsToGo, "more night")} before changes from your usual show here.`
        : last !== null && last !== undefined
          ? `${signed(last)} ${unit} from your usual on ${end}.${fill === "not-synced" ? ` ${plural(unsynced, "night")} not synced.` : ""}`
          : `Change from your usual, ${start} to ${end}.`)

  return (
    <div
      data-slot="change-from-zero"
      data-range={range}
      data-fill={fill}
      className={cn(
        "w-full max-w-[342px] font-app text-[13px] leading-[1.3]",
        className
      )}
      {...props}
    >
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${W} 160`}
        className="w-full overflow-visible"
      >
        {!learning ? (
          <g>
            <line
              x1={56}
              x2={deviceChanged ? post - 1.5 : W}
              y1={ZERO + 0.5}
              y2={ZERO + 0.5}
              className="stroke-foreground"
            />
            <text x={10} y={28.5} className={text}>
              {`+${scale} ${unit}`}
            </text>
            <text x={48} y={67.5} textAnchor="end" className={text}>
              {zeroLabel.split(" ").map((word, i) => (
                <tspan key={i} x={48} dy={i ? 16.9 : 0}>
                  {word}
                </tspan>
              ))}
            </text>
            <text x={10} y={124.5} className={text}>
              {`−${scale} ${unit}`}
            </text>
          </g>
        ) : null}

        {deviceChanged ? (
          <g>
            <line
              x1={post + 0.75}
              x2={post + 0.75}
              y1={21}
              y2={range === 90 ? 60 : 111}
              className="stroke-subtle"
              strokeWidth={1.5}
              strokeDasharray="1.5 2.5"
            />
            <text
              x={Math.min(post, W - 32)}
              y={12.5}
              textAnchor="middle"
              className={text}
            >
              {deviceLabel}
            </text>
          </g>
        ) : null}

        {!learning
          ? values.map((value, i) => {
              if (value === null || (deviceChanged && i >= firstNew))
                return null
              if (i === newest) return null
              const earlier = deviceChanged
              return (
                <g
                  key={i}
                  className={earlier ? "fill-subtle" : "fill-foreground"}
                >
                  <rect
                    x={x(i) - stem / 2}
                    y={Math.min(ZERO, y(value))}
                    width={stem}
                    height={Math.abs(y(value) - ZERO)}
                  />
                  <circle cx={x(i)} cy={y(value)} r={head} />
                </g>
              )
            })
          : null}

        {dotNights.map((i) =>
          i === newest ? null : (
            <circle
              key={i}
              cx={x(i)}
              cy={ZERO}
              r={range === 90 ? 1.5 : 2}
              className="fill-subtle"
            />
          )
        )}

        {newest >= 0 ? (
          learning || deviceChanged ? (
            halo(x(newest), ZERO, "not-yet")
          ) : last !== null && last !== undefined ? (
            <g>
              <rect
                x={x(newest) - stem / 2}
                y={Math.min(ZERO, y(last))}
                width={stem}
                height={Math.abs(y(last) - ZERO)}
                className="fill-foreground"
              />
              {halo(x(newest), y(last), "head")}
            </g>
          ) : null
        ) : null}

        {learning && dotNights.length ? (
          <text
            x={x(dotNights[0]!) - (range === 90 ? 16 : 10)}
            y={76}
            textAnchor="end"
            className={text}
          >
            {`${nightsSoFar} of ${nightsNeeded} nights`}
          </text>
        ) : null}

        {bottomNote ? (
          <text x={330} y={127.5} textAnchor="end" className={text}>
            {bottomNote}
          </text>
        ) : null}

        <text x={60} y={152.5} className={text}>
          {start}
        </text>
        <text x={330} y={152.5} textAnchor="end" className={text}>
          {end}
        </text>
      </svg>
    </div>
  )
}

export {
  ChangeFromZero,
  sampleChanges,
  type ChangeFromZeroFill,
  type ChangeFromZeroProps,
  type ChangeFromZeroRange,
}
