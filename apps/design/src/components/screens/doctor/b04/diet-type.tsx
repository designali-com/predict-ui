import { DoctorScreen, MainAction, Panel, PanelTitle, Row, RowGroupLabel, RowList, SoftAction } from "../b03/parts"
import { MultiChoices } from "./parts"

export const title = "Diet type"

// Figma 1270:48917: a new nutrition draft: the diet type (Muscle gain picked), repeat or preset, the targets with no default, and "Next: targets".

const notFilled = [
  { title: "GI cap", description: "No default exists. Enter it yourself." },
  { title: "Polyphenols", description: "No default exists. Enter it yourself." },
  { title: "Energy", description: "Needs height, weight, age and sex." },
] as const

export default function DietType() {
  return (
    <DoctorScreen top={147} gap={20}>
      <Panel>
        <PanelTitle title="Diet type" lead="New draft" />
        <MultiChoices
          label="Diet type"
          options={["Weight loss", "GLP-1 medicine", "Glucose control", "Muscle gain"]}
          value={["Muscle gain"]}
          hideLabel
          single
        />
        <SoftAction>Repeat last plan</SoftAction>
        <SoftAction>Fill from preset</SoftAction>
      </Panel>
      <Panel>
        <RowGroupLabel className="w-full py-0">Not filled</RowGroupLabel>
        <RowList label="Not filled" divided>
          {notFilled.map((item) => (
            <Row key={item.title} static className="py-1" {...item} />
          ))}
        </RowList>
        <MainAction>Next: targets</MainAction>
      </Panel>
    </DoctorScreen>
  )
}
