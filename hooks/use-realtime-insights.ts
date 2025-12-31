"use client"

import { useEffect, useState } from "react"
import { apiClient } from "@/lib/api"

export function useRealtimeInsights(campaignId = "1") {
  const [data, setData] = useState<any>(null)
  const [error, setError] = useState<Error | null>(null)
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    let eventSource: EventSource | null = null

    try {
      eventSource = apiClient.createLiveStream(
        campaignId,
        (newData) => {
          setData(newData)
          setIsConnected(true)
          setError(null)
        },
        (err) => {
          console.warn("[v0] Real-time connection unavailable, using standard polling")
          setError(err)
          setIsConnected(false)
        },
      )
    } catch (err) {
      setError(err as Error)
      setIsConnected(false)
    }

    return () => {
      if (eventSource) {
        try {
          eventSource.close()
        } catch (e) {
          // Ignore close errors
        }
        setIsConnected(false)
      }
    }
  }, [campaignId])

  return { data, error, isConnected }
}
