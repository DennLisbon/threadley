"use client"

import { useSyncExternalStore } from "react"
import { formatRelativeTime } from "@/lib/format"

const subscribe = () => () => {}

export function ClientTimeAgo({ date }: { date: string }) {
  const text = useSyncExternalStore(
    subscribe,
    () => formatRelativeTime(date), // no navegador
    () => "…" // no servidor, sem usar Date.now()
  )

  return <>{text}</>
}