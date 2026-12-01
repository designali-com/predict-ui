import { FamilyCard, FamilyPage, ItemCard } from "./parts"

export const title = "iPhone 18 Pro - 201"

// Figma 927:1254: on Twin, "Book a blood test", home or lab: Home collection
// from Rs 999 in 24 hours, or a Lab visit any day.

const OPTIONS = [
  { title: "Home collection", text: "From Rs 999, in 24 hours." },
  { title: "Lab visit", text: "Walk in any day." },
]

export default function IPhone18Pro201() {
  return (
    <FamilyPage>
      <FamilyCard title="Book a blood test" detail="Home or lab." className="gap-6 pb-[30px]">
        <div className="flex flex-col gap-[9px]">
          {OPTIONS.map((option) => (
            <button
              key={option.title}
              type="button"
              className="w-full rounded-[24px] text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              <ItemCard title={option.title} text={option.text} className="rounded-[24px]" />
            </button>
          ))}
        </div>
      </FamilyCard>
    </FamilyPage>
  )
}
