import { TodayScene } from "./parts"

export const title = "2 Turning"

// Figma 1207:7451: turning the ring back a day. A finger drags the week round,
// Tuesday comes to the top and its date shows in a lavender pill while turning.
export default function Turning() {
  return (
    <TodayScene day="T" dayName="Tuesday, 24 November">
      <span
        aria-hidden
        className="pointer-events-none absolute top-[142px] left-[267px] z-20 size-[58px] rounded-full border border-white/70 bg-white/30 shadow-[0_6px_18px_rgb(66_0_128/0.25)] backdrop-blur-[3px]"
      >
        <span className="absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/30 blur-[2px]" />
      </span>
      <p
        role="status"
        className="absolute top-[208px] left-1/2 z-20 -translate-x-1/2 rounded-full bg-lavender px-[18px] py-2.5 text-[15px] leading-[1.25] font-medium whitespace-nowrap text-brand dark:text-primary"
      >
        Tuesday, 24 November
      </p>
    </TodayScene>
  )
}
