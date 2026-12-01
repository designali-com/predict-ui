"use client"

import { FileText } from "lucide-react"

import { ChoiceChip, ChoiceGroup, NoteCard } from "@workspace/ui/predict/app/clinician"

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

export const title = "Proposed onboarding / 5 First day on Today"

const chip = "h-7 px-3.5 py-0 data-pressed:border data-pressed:border-brand/50"

// Figma 1270:7241: the Mark as reviewed sheet over Rohan's 12 Nov report: what was looked at, the next step, a reminder, a note and what Rohan will read.
export default function ProposedOnboarding5FirstDayOnToday() {
  return (
    <DoctorPage
      top={138}
      dock="today"
      scrolledTo={450}
      scrollEdge
      overlay={
        <PageSheet top={123} title="Mark as reviewed" lead="12 Nov report. All parts can be edited.">
          <ChoiceGroup label="What I looked at" multiple defaultValue={["all", "except-ferritin"]}>
            <ChoiceChip value="all" className={chip}>
              All 24 markers
            </ChoiceChip>
            <ChoiceChip value="except-ferritin" className={chip}>
              Except ferritin
            </ChoiceChip>
          </ChoiceGroup>
          <ChoiceGroup label="Next step for Rohan" defaultValue={["ask-ldl"]}>
            <ChoiceChip value="ask-ldl" className={chip}>
              Ask Dr. Mehta about LDL, Thu 3 Dec
            </ChoiceChip>
            <ChoiceChip value="none" className={chip}>
              None
            </ChoiceChip>
          </ChoiceGroup>
          <ChoiceGroup label="Reminder, second" defaultValue={["retest-d"]}>
            <ChoiceChip value="retest-d" className={chip}>
              Retest Vitamin D in March
            </ChoiceChip>
            <ChoiceChip value="none" className={chip}>
              None
            </ChoiceChip>
          </ChoiceGroup>
          <FormField label="Note (optional)" placeholder="In your own words" radius={43} />
          <NoteCard title="Rohan will read" className="shadow-none">
            Dr. Mehta, Physician, Mehta Health, Reg. no. 000000, read your 12 Nov report on 25 Nov. Ferritin is waiting,
            its unit is unclear. Next step: Ask Dr. Mehta about LDL, Thu 3 Dec. Reminder: Retest Vitamin D in March. This
            shows it was read. It is not a statement that all is well.
          </NoteCard>
          <MainAction>Mark as reviewed</MainAction>
          <SecondAction>Cancel</SecondAction>
        </PageSheet>
      }
    >
      <ReportHeadCard />
      <MarkersCard />
      <FullReportCard icon={<FileText aria-hidden="true" strokeWidth={1.75} />}>
        <MainAction>Mark as reviewed</MainAction>
      </FullReportCard>
    </DoctorPage>
  )
}
