import { FileText } from "lucide-react"

import { CardAction, LogCard, LogCardHeader, TodayScene } from "./parts"

export const title = "Report card"

// Figma 939:1374: the pod turned into the Report card: lay the page flat, then scan it.
export default function ReportCard() {
  return (
    <TodayScene pills={false} today="soft" ask="card">
      <LogCard label="Add a report" className="px-[29px]">
        <LogCardHeader icon={FileText} title="Report" />
        <p className="w-full text-[15px] leading-[1.25]">Lay the page flat in good light.</p>
        <CardAction>Scan your report</CardAction>
      </LogCard>
    </TodayScene>
  )
}
