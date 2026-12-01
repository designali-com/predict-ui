import { cn } from "@workspace/ui/lib/utils"

import { BodyCard, BodyCardText, TodayPage } from "./parts"

export const title = "Loading"

// Figma 1205:6494: Today while last night is read from the watch: a card of
// skeleton lines over the body.

function SkeletonLine({ className }: { className?: string }) {
  return <span aria-hidden className={cn("block rounded-[9px] bg-white/18 animate-pulse motion-reduce:animate-none", className)} />
}

export default function Loading() {
  return (
    <TodayPage chips={{ muscle: [230, 422], twin: [26, 512] }}>
      <BodyCard className="top-[600px]" role="status" aria-busy="true">
        <BodyCardText>Reading last night from your watch</BodyCardText>
        <SkeletonLine className="h-3.5 w-[180px]" />
        <SkeletonLine className="h-3.5 w-[230px]" />
        <SkeletonLine className="h-11 w-full" />
      </BodyCard>
    </TodayPage>
  )
}
