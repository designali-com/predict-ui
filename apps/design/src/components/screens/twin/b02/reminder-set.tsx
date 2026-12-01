import { AgeSummary, TwinClock, TwinHomePage, TwinToast, YourSystemsCard } from "./parts"

export const title = "Reminder set"

// Figma 1218:47018: the Twin home after Remind me: the clock with 38/44, the
// −7 years badge and 76.8%, Your systems, and the "Reminder set" toast with
// Undo and Change.
export default function ReminderSet() {
  return (
    <TwinHomePage
      height={1073}
      overlay={
        <TwinToast
          title="Reminder set"
          description="Retest Vitamin D, March. In Plans"
          actions={["Undo", "Change"]}
          top={706}
        />
      }
    >
      <TwinClock label="Twin Age clock: 38 of 44, 7 years younger, 76.8%">
        <p className="absolute top-[198px] left-1/2 -translate-x-1/2 text-[13px] tabular-nums">38/44</p>
        <span className="absolute top-[217px] left-1/2 -translate-x-1/2 rounded-full bg-[#5200a0] px-1.5 py-1 text-[6.4px] leading-none font-medium whitespace-nowrap text-white">
          -7 YEARS
        </span>
        <p className="absolute top-[270px] left-1/2 -translate-x-1/2 text-[26px] leading-none tabular-nums">76.8%</p>
      </TwinClock>
      <AgeSummary top={463} />
      <YourSystemsCard top={593} />
    </TwinHomePage>
  )
}
