import { DoctorScreen, MainAction, Panel, PanelTitle, Row, RowList, SoftAction } from "../b03/parts"

export const title = "Check and approve"

// Figma 1270:49309: the nutrition plan to check before approving (muscle gain, protein at least 110 g, four meals, extra off), the safety override note, "Approve and send to patient" and "Save draft".

const summary = [
  ["Diet type", "Muscle gain"],
  ["Protein", "At least 110 g"],
  ["Other targets", "Not set"],
  ["Meals", "4: breakfast, lunch, snack, dinner"],
  ["Extra after a harder day", "Off"],
] as const

export default function CheckAndApprove() {
  return (
    <DoctorScreen top={147} gap={11}>
      <Panel>
        <PanelTitle title="Check and approve" lead="Rohan K. Not seen by the patient until approved." />
        <RowList label="The plan" divided className="gap-3">
          {summary.map(([label, value]) => (
            <Row key={label} static title={label} meta={value} className="px-3 py-1" />
          ))}
        </RowList>
      </Panel>
      <Panel>
        <h2 className="w-full text-[17px] leading-[1.2] font-medium text-foreground">Safety override</h2>
        <p className="w-full text-sm leading-5 text-subtle">
          Weight loss plans only. Pick a reason, recorded with your name. Pregnancy, breastfeeding and an
          eating-disorder signal are never overridden.
        </p>
        <MainAction>Approve and send to patient</MainAction>
        <SoftAction>Save draft</SoftAction>
      </Panel>
    </DoctorScreen>
  )
}
