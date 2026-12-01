import { ThreadAiLine, ThreadPersonLine, ThreadScreen } from "./parts"

export const title = "iPhone 18 Pro - 176"

// Figma 932:2621: the Vitamin D follow-up thread: Predict flags a high sugar
// reading and suggests Dr. Iyer, a family message asks about pizza after
// Sunday's walk, then the alert repeats; the composer reads "Message".
const AVATAR = "/app/reference-phone/b05/avatar-family.png"

export default function IPhone18Pro1763() {
  return (
    <ThreadScreen title="Vitamin D follow-up" placeholder="Message">
      <div className="mt-[37px] flex flex-col gap-[47px]">
        <ThreadAiLine time="2:10 pm">Sugar reading before breakfast: 148 mg/dL, higher than usual</ThreadAiLine>
        <ThreadAiLine time="2:10 pm">Please check with Dr. Iyer</ThreadAiLine>
        <ThreadPersonLine time="2:10 pm" name="Family member" src={AVATAR}>
          Can we do pizza after the walk on Sunday?
        </ThreadPersonLine>
        <div className="mt-[15px]">
          <ThreadAiLine time="2:10 pm">Sugar reading before breakfast: 148 mg/dL, higher than usual</ThreadAiLine>
        </div>
        <ThreadAiLine time="2:10 pm">Please check with Dr. Iyer</ThreadAiLine>
      </div>
    </ThreadScreen>
  )
}
