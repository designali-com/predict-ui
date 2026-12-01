"use client"

import {
  ChoiceChip,
  ChoiceGroup,
  ClinicianInput,
} from "@workspace/ui/predict/app/clinician"

export function ClinicianForm() {
  return (
    <div className="flex w-[382px] max-w-full flex-col gap-5 font-app text-foreground">
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Work email</span>
        <ClinicianInput type="email" placeholder="name@clinic.com" />
      </label>
      <ChoiceGroup label="Role" defaultValue={["doctor"]}>
        <ChoiceChip value="doctor">Doctor</ChoiceChip>
        <ChoiceChip value="nurse">Nurse</ChoiceChip>
        <ChoiceChip value="coach">Health coach</ChoiceChip>
      </ChoiceGroup>
      <ChoiceGroup label="What you look after" multiple defaultValue={["heart", "sleep"]}>
        <ChoiceChip value="heart">Heart</ChoiceChip>
        <ChoiceChip value="sleep">Sleep</ChoiceChip>
        <ChoiceChip value="metabolic">Metabolic</ChoiceChip>
        <ChoiceChip value="mind">Mind</ChoiceChip>
      </ChoiceGroup>
    </div>
  )
}
