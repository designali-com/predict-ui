import { CardHeading, CardRow, OpenButton, TwinCard, TwinPage } from "./parts"

export const title = "Systems, all in range"

const SYSTEMS = [
  { name: "Vitamins and minerals", line: "In your lab’s range" },
  { name: "Heart and blood vessels", line: "In your lab’s range" },
  { name: "Blood sugar", line: "In your lab’s range" },
  { name: "Bones", line: "In your lab’s range" },
  { name: "Immune", line: "In your lab’s range" },
  { name: "Brain", line: "Not measured in this report" },
]

// Figma 1218:47134: Your systems when all 24 markers are in the lab's range,
// Brain not measured in this report, and the next test in March.
export default function SystemsAllInRange() {
  return (
    <TwinPage>
      <TwinCard innerClassName="gap-5">
        <CardHeading
          title="Your systems"
          line="24 of 24 markers in your lab’s range"
          tone="subtle"
          action={<OpenButton label="Open your systems" />}
        />
        {SYSTEMS.map((system) => (
          <CardRow key={system.name} title={system.name} line={system.line} />
        ))}
      </TwinCard>
      <TwinCard>
        <CardHeading
          title="Next test"
          line="March. Remind me"
          tone="subtle"
          action={<OpenButton label="Open next test" />}
        />
      </TwinCard>
    </TwinPage>
  )
}
