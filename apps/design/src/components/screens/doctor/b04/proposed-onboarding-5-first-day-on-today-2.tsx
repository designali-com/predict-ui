import { ShieldCheck } from "lucide-react"

import {
  ActiveMedicines,
  DarkToast,
  DoctorScreen,
  GlassSheet,
  MainAction,
  Panel,
  PanelTitle,
  Row,
  SheetHeading,
  SoftAction,
} from "../b03/parts"

export const title = "Proposed onboarding / 5 First day on Today"

// Figma 1270:48028: Rohan's medicines after issuing Vitamin B12, the toast "Issued. Each item is on Rohan's list with your name." and the sheet "Stop Vitamin D?" with Stop and Keep.

export default function MedicinesStopVitaminD() {
  return (
    <DoctorScreen
      top={147}
      overlay={
        <>
          <DarkToast className="top-[682px] min-h-[74px]">
            Issued. Each item is on Rohan&rsquo;s list with your name.
          </DarkToast>
          <GlassSheet label="Stop Vitamin D?" height={267}>
            <SheetHeading title="Stop Vitamin D?" lead="It leaves Rohan’s list today." />
            <MainAction>Stop</MainAction>
            <SoftAction>Keep</SoftAction>
          </GlassSheet>
        </>
      }
    >
      <Panel>
        <PanelTitle title="Medicines" lead="Rohan K. In-app list with reminders. Not a pharmacy prescription." />
        <div role="list" aria-label="Drug allergies" className="w-full">
          <Row
            icon={<ShieldCheck aria-hidden="true" />}
            title="Drug allergies"
            description="None recorded here. Ask, other clinics too."
            meta="Add"
          />
        </div>
        <div className="flex w-full flex-col gap-1">
          <ActiveMedicines extra />
        </div>
        <MainAction>New prescription</MainAction>
      </Panel>
    </DoctorScreen>
  )
}
