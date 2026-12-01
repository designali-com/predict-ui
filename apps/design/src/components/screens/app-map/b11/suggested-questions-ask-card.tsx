import { GoodToKnow, LavenderCard, WhitePage } from "./parts"

export const title = "Suggested questions (Ask card)"

// Figma 915:3112: Try asking, "Tap a question." Two question cards, How is my
// recovery? (from sleep and HRV) and What changed this week? (your trends), then
// a note. (The app map shows this frame dimmed.)

const QUESTIONS = [
  { question: "How is my recovery?", detail: "From sleep and HRV." },
  { question: "What changed this week?", detail: "Your trends." },
]

export default function SuggestedQuestionsAskCard() {
  return (
    <WhitePage title="Try asking" lead="Tap a question.">
      {QUESTIONS.map(({ question, detail }) => (
        <button
          key={question}
          type="button"
          className="w-full rounded-[40px] text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <LavenderCard padding="none" className="gap-1 p-[18px]">
            <span className="text-[17px] leading-none font-medium text-foreground">{question}</span>
            <span className="text-sm leading-5 text-subtle">{detail}</span>
          </LavenderCard>
        </button>
      ))}
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
