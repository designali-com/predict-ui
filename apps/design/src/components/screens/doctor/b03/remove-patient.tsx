import {
  DangerAction,
  DoctorScreen,
  GlassSheet,
  OverviewPanels,
  PatientHeader,
  SheetHeading,
  SoftAction,
  WordsCard,
} from "./parts"

export const title = "Remove patient"

// Figma 1270:45132: Rohan's Overview with the "Remove this patient?" sheet risen over it: what removing means, Remove and Cancel.

export default function RemovePatient() {
  return (
    <DoctorScreen
      top={141}
      overlay={
        <GlassSheet label="Remove this patient?" height={584}>
          <SheetHeading title="Remove this patient?" lead="They keep their own data." />
          <WordsCard title="Rohan K.">
            Your access ends as soon as you remove. What you set stays, marked &quot;set by Dr. Mehta, no longer
            your clinic&quot;, and Rohan is told to check with a doctor.
          </WordsCard>
          <DangerAction>Remove</DangerAction>
          <SoftAction>Cancel</SoftAction>
        </GlassSheet>
      }
    >
      <PatientHeader tab="overview" />
      <OverviewPanels />
    </DoctorScreen>
  )
}
