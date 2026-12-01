import { ReportsCard, TwinPage } from "./parts"

export const title = "Reports"

// Figma 1215:46621: the saved reports, newest first, with Add a report.
export default function Reports() {
  return (
    <TwinPage>
      <ReportsCard spaced />
    </TwinPage>
  )
}
