"use client"

import { NoticeCard } from "@workspace/ui/predict/health/notice-card"

export function NoticeCardStatus() {
  return (
    <div className="flex w-full max-w-[382px] flex-col gap-4">
      <NoticeCard kind="offline" savedAt="08:14" />
      <NoticeCard kind="syncing" device="Apple Watch" />
    </div>
  )
}
