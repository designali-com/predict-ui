import { FileText } from "lucide-react"

import {
  DoctorPage,
  FormField,
  FullReportCard,
  MainAction,
  MarkersCard,
  PageSheet,
  ReportHeadCard,
  SecondAction,
} from "./parts"

export const title = "Review not saved"

// Figma 1270:43989: the 12 Nov report under a Not saved sheet: no connection, the note kept until sent, Try again and Cancel.
export default function ReviewNotSaved() {
  return (
    <DoctorPage
      top={138}
      overlay={
        <PageSheet top={507} title="Not saved" lead="No connection. Rohan has not been told anything.">
          <FormField
            label="Kept here until you send it"
            defaultValue="Except ferritin. Ask Dr. Mehta about LDL, Thu 3 Dec."
            radius={16}
          />
          <MainAction>Try again</MainAction>
          <SecondAction>Cancel</SecondAction>
        </PageSheet>
      }
    >
      <ReportHeadCard />
      <MarkersCard />
      <FullReportCard icon={<FileText aria-hidden="true" strokeWidth={1.75} />} />
    </DoctorPage>
  )
}
