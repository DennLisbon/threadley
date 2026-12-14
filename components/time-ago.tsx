import { Suspense } from "react"
import { connection } from "next/server"
import { formatRelativeTime } from "@/lib/format"

async function RelativeTime({ date }: { date: string }) {
  await connection()
  return <>{formatRelativeTime(date)}</>
}

export function TimeAgo({ date }: { date: string }) {
  return (
    <Suspense fallback={<span>…</span>}>
      <RelativeTime date={date} />
    </Suspense>
  )
}