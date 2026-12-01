import { Bell, FileText, ShieldCheck, UserRound } from "lucide-react"

import { DangerAction, DoctorScreen, GlassSheet, HomePanels, Row, RowList, SheetHeading } from "./parts"

export const title = "Clinician profile"

// Figma 1270:46203: Home with the clinician's Profile sheet: clinic, registration, notifications, cover when away, and Sign out.

export default function ClinicianProfile() {
  return (
    <DoctorScreen
      greeting
      top={145}
      overlay={
        <GlassSheet label="Profile" height={689}>
          <SheetHeading size="lg" title="Profile" lead="Dr. Mehta, Physician" />
          <RowList label="Profile" className="gap-[15px]">
            <Row icon={<ShieldCheck aria-hidden="true" />} title="Clinic" meta="Mehta Health" plain />
            <Row icon={<FileText aria-hidden="true" />} title="Registration" meta="Reg. no. 000000" plain />
            <Row icon={<Bell aria-hidden="true" />} title="Notifications" meta="On" plain />
            <Row icon={<UserRound aria-hidden="true" />} title="Cover when away" meta="Choose" plain />
          </RowList>
          <p className="text-[13px] leading-[1.25] text-subtle">
            Notifications name no patient and show no reading. While you are away, patients read who is covering
            before they write.
          </p>
          <DangerAction className="text-sm">Sign out</DangerAction>
        </GlassSheet>
      }
    >
      <HomePanels />
    </DoctorScreen>
  )
}
