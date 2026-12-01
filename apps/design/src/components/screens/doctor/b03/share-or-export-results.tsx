import { Download, FileText, Share } from "lucide-react"

import { DoctorScreen, GlassSheet, OverviewPanels, PatientHeader, Row, RowList, SheetHeading, SoftAction } from "./parts"

export const title = "Share or export: results"

// Figma 1270:45921: The "Share or export" sheet after each action: PDF saved, Rohan can see it, sending to records failed with a retry.

export default function ShareOrExportResults() {
  return (
    <DoctorScreen
      top={141}
      overlay={
        <GlassSheet label="Share or export" height={584}>
          <SheetHeading title="Share or export" lead="Wearable summary, last 14 days" />
          <RowList label="Share or export" className="gap-[15px]">
            <Row plain static icon={<FileText aria-hidden="true" />} title="Export PDF" meta="Saved" />
            <Row plain static icon={<Share aria-hidden="true" />} title="Share with patient" meta="Rohan can see it" />
            <Row
              icon={<Download aria-hidden="true" />}
              title="Send to records"
              meta="Not sent, retry"
              chevron={false}
            />
          </RowList>
          <SoftAction>Close</SoftAction>
        </GlassSheet>
      }
    >
      <PatientHeader tab="overview" />
      <OverviewPanels visitPage />
    </DoctorScreen>
  )
}
