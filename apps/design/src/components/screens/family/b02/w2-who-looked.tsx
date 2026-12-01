import { PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import {
  FAMILY_ASSETS,
  FamilyCard,
  FamilyCardText,
  FamilyCardTitle,
  FamilyHome,
  FamilyRingStatus,
  InfoRow,
  RingFace,
  cardButtonText,
} from "./parts"

export const title = "W2 Who looked"

// Figma 1238:53810: on Meera's phone, Rohan large on the ring ("Rohan sees 2 things") and a card of when he looked at what she shares.
export default function W2WhoLooked() {
  return (
    <Screen>
      <FamilyHome
        name="Meera"
        avatarSrc={FAMILY_ASSETS.meeraLarge}
        ring={
          <>
            <RingFace step={-2.35} name="Family member" src={FAMILY_ASSETS.man} />
            <RingFace step={-1.25} name="Family member" src={FAMILY_ASSETS.meera} />
            <RingFace step={0} name="Rohan" src={FAMILY_ASSETS.manLarge} variant="center" size={86} imageSize={76} />
            <RingFace step={1.25} name="Family member" src={FAMILY_ASSETS.meera} />
            <RingFace step={2.35} name="Family member" src={FAMILY_ASSETS.man} />
          </>
        }
        status={<FamilyRingStatus title="Rohan sees 2 things" description="Mood, steps and activity" />}
        cardsTop={335}
      >
        <FamilyCard>
          <FamilyCardTitle>Who looked</FamilyCardTitle>
          <FamilyCardText>Rohan, at what you share</FamilyCardText>
          <div role="list" className="flex w-full flex-col gap-3">
            <InfoRow title="Steps and activity" status="Today, 9:02 am" />
            <InfoRow title="Mood" status="Today, 9:02 am" />
            <InfoRow title="Steps and activity" status="Mon, 7:40 pm" />
          </div>
          <PredictButton variant="accent" block className={cardButtonText}>
            Change what Rohan sees
          </PredictButton>
          <PredictButton variant="accent" block className={cardButtonText}>
            Stop sharing with Rohan
          </PredictButton>
        </FamilyCard>
      </FamilyHome>
    </Screen>
  )
}
