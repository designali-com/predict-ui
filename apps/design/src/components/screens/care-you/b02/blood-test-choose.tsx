import { DetailCard, DetailCardText } from "@workspace/ui/predict/app/care"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CareCard, CarePage } from "./parts"

export const title = "Blood test: choose"

// Figma 1282:62715: Book a blood test, the 24-marker panel and its price, fasting, a note on the test, and Choose an address.
export default function BloodTestChoose() {
  const cards = [
    { title: "Blood panel, 24 markers", text: "Rs 2,499. Home collection Rs 0." },
    { title: "Before the collection", text: "Fast from 10 pm the night before." },
    { title: "About this test", text: "Say why if you want to. Results go on your record." },
  ]
  return (
    <CarePage>
      <CareCard title="Book a blood test" description="Home collection, India only">
        {cards.map((card) => (
          <DetailCard key={card.title} title={card.title} className="p-[18px]">
            <DetailCardText>{card.text}</DetailCardText>
          </DetailCard>
        ))}
        <PredictButton className="w-[290px]">Choose an address</PredictButton>
      </CareCard>
    </CarePage>
  )
}
