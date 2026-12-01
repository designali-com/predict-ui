import type * as React from "react"

// Icons drawn in the PREDICT app flows (Figma "Proposed" sections). Paths are
// copied from the Figma vectors; colours follow `currentColor` so they theme.

type IconProps = React.ComponentProps<"svg">

function Svg({ size, viewBox, children, ...props }: IconProps & { size: number; viewBox: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {children}
    </svg>
  )
}

/** The PREDICT mark, two interlocking corners. 64 × 72 at full size. */
function PredictMark(props: IconProps) {
  return (
    <svg
      width={64}
      height={72}
      viewBox="0 0 64.0017 71.6931"
      fill="currentColor"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M64.0017 34.0586V45.2935H46.1668C41.4478 45.2935 37.6021 49.1561 37.6021 53.8583V71.6931H26.3672V53.8583C26.3672 46.0325 30.9686 39.2142 37.6021 36.0067C40.2051 34.7471 43.1104 34.0586 46.1668 34.0586H64.0017Z" />
      <path d="M6.86646e-05 37.6345V26.3996H17.8349C22.5539 26.3996 26.3996 22.5371 26.3996 17.8348V0H37.6346V17.8348C37.6346 25.6607 33.0331 32.4789 26.3996 35.6865C23.7966 36.946 20.8913 37.6345 17.8349 37.6345H6.86646e-05Z" />
    </svg>
  )
}

function ChevronLeftIcon(props: IconProps) {
  return (
    <Svg size={20} viewBox="0 0 20 20" {...props}>
      <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  )
}

function ChevronRightIcon(props: IconProps) {
  return (
    <Svg size={16} viewBox="0 0 16 16" {...props}>
      <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  )
}

/** Nine dots: the "everything" menu in the dock. */
function GridIcon(props: IconProps) {
  const dots = [5, 12, 19].flatMap((cy) => [5, 12, 19].map((cx) => [cx, cy] as const))
  return (
    <Svg size={24} viewBox="0 0 24 24" {...props}>
      {dots.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={1.5} fill="currentColor" />
      ))}
    </Svg>
  )
}

/** Clock: the Today tab. `filled` is the selected look (a disc with the hands cut out). */
function TodayIcon({ filled = false, ...props }: IconProps & { filled?: boolean }) {
  return (
    <Svg size={20} viewBox="0 0 20 20" {...props}>
      {filled ? (
        <>
          <circle cx={10} cy={10} r={8.33} fill="currentColor" />
          <path d="M10 5V10H13.3333" stroke="var(--brand)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <circle cx={10} cy={10} r={8.33} stroke="currentColor" strokeLinecap="round" />
          <path d="M10 5V10H13.3333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </Svg>
  )
}

/** Dashed ring with a centre dot: the Twin tab. */
function TwinIcon({ filled = false, ...props }: IconProps & { filled?: boolean }) {
  const arcs = [
    "M8.41797 1.81695C9.46368 1.6131 10.5389 1.6131 11.5846 1.81695",
    "M14.668 3.09167C15.5532 3.69022 16.3144 4.45423 16.9096 5.34167",
    "M18.1836 8.41602C18.3874 9.46173 18.3874 10.537 18.1836 11.5827",
    "M16.9102 14.666C16.3116 15.5512 15.5476 16.3124 14.6602 16.9077",
    "M11.5846 18.1836C10.5389 18.3872 9.4637 18.3872 8.41797 18.1836",
    "M5.33151 16.9083C4.44628 16.3098 3.6851 15.5458 3.08984 14.6583",
    "M1.81695 11.5827C1.6131 10.537 1.6131 9.46173 1.81695 8.41602",
    "M3.08984 5.33334C3.68839 4.44812 4.4524 3.68693 5.33984 3.09167",
  ]
  return (
    <Svg size={20} viewBox="0 0 20 20" {...props}>
      {arcs.map((d) => (
        <path key={d} d={d} stroke="currentColor" strokeWidth={filled ? 1.6 : 1.04} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      <circle cx={10} cy={10} r={0.83} stroke="currentColor" strokeWidth={1.04} fill={filled ? "currentColor" : "none"} />
    </Svg>
  )
}

function BloodTestIcon(props: IconProps) {
  return (
    <Svg size={20} viewBox="0 0 20 20" {...props}>
      <path
        d="M7.08415 7.08415L12.9175 12.9175M8.75082 17.0842L17.0842 8.75082C17.4735 8.36921 17.7834 7.9142 17.9959 7.41208C18.2083 6.90997 18.3191 6.37072 18.3219 5.82552C18.3246 5.28032 18.2193 4.73998 18.0119 4.23575C17.8046 3.73151 17.4993 3.27339 17.1138 2.88787C16.7282 2.50235 16.2701 2.19708 15.7659 1.98971C15.2617 1.78234 14.7213 1.67699 14.1761 1.67974C13.6309 1.68249 13.0917 1.7933 12.5896 2.00575C12.0874 2.21821 11.6324 2.52809 11.2508 2.91748L2.91748 11.2508C2.52809 11.6324 2.21821 12.0874 2.00575 12.5896C1.7933 13.0917 1.68249 13.6309 1.67974 14.1761C1.67699 14.7213 1.78234 15.2617 1.98971 15.7659C2.19708 16.2701 2.50235 16.7282 2.88787 17.1138C3.27339 17.4993 3.73151 17.8046 4.23575 18.0119C4.73998 18.2193 5.28032 18.3246 5.82552 18.3219C6.37072 18.3191 6.90997 18.2083 7.41208 17.9959C7.9142 17.7834 8.36921 17.4735 8.75082 17.0842Z"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

function ClockIcon(props: IconProps) {
  return (
    <Svg size={20} viewBox="0 0 20 20" {...props}>
      <circle cx={10} cy={10} r={8.33} stroke="currentColor" strokeWidth={1.6} />
      <path d="M10 5V10L13.3333 11.6667" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  )
}

function AppleIcon(props: IconProps) {
  return (
    <Svg size={14} viewBox="0 0 14 14" {...props}>
      <path
        d="M12.4634 4.7726C12.3803 4.8356 10.9127 5.6434 10.9127 7.4396C10.9127 9.5172 12.7802 10.2522 12.8361 10.2704C12.8275 10.3152 12.5394 11.277 11.8514 12.257C11.238 13.1194 10.5973 13.9804 9.62274 13.9804C8.64811 13.9804 8.39728 13.4274 7.2722 13.4274C6.17577 13.4274 5.7859 13.9986 4.89442 13.9986C4.00294 13.9986 3.38091 13.2006 2.66572 12.2206C1.8373 11.0698 1.16797 9.282 1.16797 7.5852C1.16797 4.8636 2.9796 3.4202 4.76256 3.4202C5.70994 3.4202 6.49964 4.0278 7.09446 4.0278C7.66059 4.0278 8.54346 3.3838 9.62129 3.3838C10.0297 3.3838 11.4974 3.4202 12.4634 4.7726ZM9.10964 2.2316C9.55537 1.715 9.87066 0.9982 9.87066 0.2814C9.87066 0.182 9.86209 0.0812 9.84342 0C9.11822 0.0266 8.25541 0.4718 7.73514 1.0612C7.32663 1.5148 6.94542 2.2316 6.94542 2.9582C6.94542 3.0674 6.96403 3.1766 6.97266 3.2116C7.01851 3.22 7.093 3.2298 7.16755 3.2298C7.81826 3.2298 8.63662 2.8042 9.10964 2.2316Z"
        fill="currentColor"
      />
    </Svg>
  )
}

export {
  AppleIcon,
  BloodTestIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  GridIcon,
  PredictMark,
  TodayIcon,
  TwinIcon,
  type IconProps,
}
