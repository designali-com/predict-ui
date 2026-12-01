import { Download, FileText, Share } from "lucide-react"

import { DoctorScreen, GlassSheet, OverviewPanels, PatientHeader, Row, RowList, SheetHeading, SoftAction } from "./parts"

export const title = "Share or export"

// Figma 1270:45775: Rohan's Overview with the "Share or export" sheet: the wearable summary as a PDF, shared with the patient, or sent to records.

export default function ShareOrExport() {
  return (
    <DoctorScreen
      top={141}
      overlay={
        <GlassSheet label="Share or export" height={584}>
          <SheetHeading title="Share or export" lead="Wearable summary, last 14 days" />
          <RowList label="Share or export" className="gap-[15px]">
            <Row plain icon={<FileText aria-hidden="true" />} title="Export PDF" />
            <Row plain icon={<Share aria-hidden="true" />} title="Share with patient" />
            <Row plain icon={<Download aria-hidden="true" />} title="Send to records" />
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
