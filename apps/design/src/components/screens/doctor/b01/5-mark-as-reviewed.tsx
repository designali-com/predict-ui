import { ReportPage } from "./parts"

export const title = "5 Mark as reviewed"

// Figma 1270:7141: the report scrolled to its end: all 24 markers, the original PDF, the markers again and Mark as reviewed.
export default function MarkAsReviewed() {
  return <ReportPage scrolled />
}
