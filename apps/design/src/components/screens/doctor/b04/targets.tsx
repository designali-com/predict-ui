import { DoctorScreen, MainAction, Panel, PanelTitle, PillField } from "../b03/parts"

export const title = "Targets"

// Figma 1270:49022: daily nutrition targets as lowest and highest: energy, carbs, protein (110 g low), fat, fibre, GI cap and polyphenols, then "Next: meals".

const pairs = [
  ["Energy low, kcal", "Energy high, kcal"],
  ["Carbs low, g", "Carbs high, g"],
  ["Protein low, g", "Protein high, g"],
  ["Fat low, g", "Fat high, g"],
] as const

const values: Record<string, string> = { "Protein low, g": "110" }

export default function Targets() {
  return (
    <DoctorScreen top={147}>
      <Panel className="gap-[18px]">
        <PanelTitle title="Targets" lead="Per day. Lowest and highest." />
        {pairs.map((pair) => (
          <div key={pair[0]} className="flex w-full gap-2">
            {pair.map((label) => (
              <PillField
                key={label}
                label={label}
                placeholder="Not set"
                defaultValue={values[label]}
                inputMode="numeric"
              />
            ))}
          </div>
        ))}
        <div className="flex w-full gap-2">
          {["Fibre min, g", "GI cap", "Polyph. min, mg"].map((label) => (
            <PillField key={label} label={label} placeholder="Not set" inputMode="numeric" />
          ))}
        </div>
        <MainAction>Next: meals</MainAction>
      </Panel>
    </DoctorScreen>
  )
}
