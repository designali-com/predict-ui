import { ActionRow, DesktopField, DesktopPage, GoodToKnow, PrimaryAction, SplitLayout } from "./parts"

export const title = "Family / Add child"

// Figma 903:12916: "Add a child" form: name and birth date, then Add child.
export default function FamilyAddChild() {
  return (
    <DesktopPage>
      <SplitLayout
        title="Add a child"
        lead="You manage their account."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <div className="flex w-full flex-col gap-4">
          <DesktopField label="Name" placeholder="Child name" />
          <DesktopField label="Birth date" placeholder="DD / MM / YYYY" inputMode="numeric" />
        </div>
        <ActionRow>
          <PrimaryAction>Add child</PrimaryAction>
        </ActionRow>
      </SplitLayout>
    </DesktopPage>
  )
}
