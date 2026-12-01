"use client"

import {
  ClinicianCard,
  ClinicianDivider,
  ClinicianLead,
  ClinicianPage,
  ClinicianPill,
  ClinicianRow,
  ClinicianSection,
  ClinicianTitle,
  WaitBadge,
} from "@workspace/ui/predict/app/clinician"

const waiting = [
  { name: "Rohan K.", note: "New blood test, LDL up", days: 23 },
  { name: "Kabir M.", note: "Asked about his sleep", days: 4 },
  { name: "Asha P.", note: "Plan due for review", days: 1 },
]

export function ClinicianDemo() {
  return (
    <div className="relative flex h-[600px] w-[402px] max-w-full flex-col overflow-hidden rounded-[35px] bg-background font-app text-foreground ring-1 ring-foreground/10">
      <ClinicianPage>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <ClinicianTitle>Patients</ClinicianTitle>
            <ClinicianLead>3 need you today</ClinicianLead>
          </div>
          <div className="flex gap-2">
            <ClinicianPill>More</ClinicianPill>
            <ClinicianPill tone="lavender">Add patient</ClinicianPill>
          </div>
        </div>
        <ClinicianCard aria-label="Needs review">
          <ClinicianSection>Needs review, {waiting.length}</ClinicianSection>
          {waiting.map((patient, index) => (
            <div key={patient.name} className="contents">
              {index > 0 ? <ClinicianDivider /> : null}
              <ClinicianRow
                leading={<WaitBadge days={patient.days} />}
                title={patient.name}
                description={patient.note}
              />
            </div>
          ))}
        </ClinicianCard>
      </ClinicianPage>
    </div>
  )
}
