import { DoctorScreen, MainAction, Panel, PanelTitle, PillField, SoftAction, SwitchRow } from "../b03/parts"

export const title = "Meals"

// Figma 1270:49146: meal times and their share of the day (breakfast, lunch, snack, dinner), "Add a meal time", the switch for more food after a harder day, and "Next: check".

const meals = [
  ["Breakfast", "08:30", "30"],
  ["Lunch", "13:30", "30"],
  ["Snack", "16:00", "10"],
  ["Dinner", "20:30", "30"],
] as const

export default function Meals() {
  return (
    <DoctorScreen top={147}>
      <Panel className="gap-[18px]">
        <PanelTitle title="Meals" lead="Shares must add to 100%." />
        {meals.map(([meal, time, share]) => (
          <div key={meal} className="flex w-full gap-2">
            <PillField label="Meal" defaultValue={meal} className="[&_input]:px-3" />
            <PillField label="Time" defaultValue={time} />
            <PillField label="Share, %" defaultValue={share} inputMode="numeric" />
          </div>
        ))}
        <SoftAction>Add a meal time</SoftAction>
        <SwitchRow title="More food after a harder day" description="From the patient’s watch, at most 0%" />
        <MainAction>Next: check</MainAction>
      </Panel>
    </DoctorScreen>
  )
}
