"use client"

import { NoticeCard, type NoticeKind } from "@workspace/ui/predict/health/notice-card"

const kinds: NoticeKind[] = ["not-synced", "access-off", "sync-failed", "no-device", "guardian-needed"]

export function NoticeCardKinds() {
  return (
    <div className="flex w-full max-w-[382px] flex-col gap-4">
      {kinds.map((kind) => (
        <NoticeCard key={kind} kind={kind} />
      ))}
    </div>
  )
}
