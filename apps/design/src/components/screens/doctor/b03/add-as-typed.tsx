import { DoctorScreen, MainAction, Panel, PanelTitle, PillChoices, PillField, WordsCard } from "./parts"

export const title = "Add as typed"

// Figma 1270:47407: Adding "vita" as typed: the name, medicine or supplement, a note that it goes on the list unchecked, and "Continue".

export default function AddAsTyped() {
  return (
    <DoctorScreen top={147}>
      <Panel>
        <PanelTitle title="Add as typed" lead="Not in the checked list." />
        <PillField label="Name" defaultValue="vita" tall />
        <PillChoices label="This is a" options={["Medicine", "Supplement"]} value="Supplement" />
        <WordsCard title="Typed name, not checked">
          It goes on the list in your words and is marked as not checked.
        </WordsCard>
        <MainAction>Continue</MainAction>
      </Panel>
    </DoctorScreen>
  )
}
