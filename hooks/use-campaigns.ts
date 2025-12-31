"use client"

import { useQuery } from "@tanstack/react-query"
import { apiClient } from "@/lib/api"
import { mockCampaigns, mockInsights } from "@/lib/mock-data"

export function useCampaigns() {
  return useQuery({
    queryKey: ["campaigns"],
    queryFn: async () => {
      try {
        const res = await apiClient.getCampaigns()
        return res.campaigns
      } catch (error) {
        console.warn("[v0] API Error (Campaigns), using mock:", error)
        return mockCampaigns
      }
    },
    staleTime: 30000,
    retry: 1,
  })
}

export function useAggregateInsights() {
  return useQuery({
    queryKey: ["insights-aggregate"],
    queryFn: async () => {
      try {
        const res = await apiClient.getAggregateInsights()
        return res.insights
      } catch (error) {
        console.warn("[v0] API Error (Insights), using mock:", error)
        return mockInsights.insights
      }
    },
    staleTime: 30000,
    retry: 1,
  })
}

export function usePerformance(id: string | null) {
  return useQuery({
    queryKey: ["performance", id],
    queryFn: async () => {
      if (!id || id === "7d") {
        return null
      }

      try {
        const res = await apiClient.getCampaignInsights(id)
        return res.insights
      } catch (error) {
        console.warn(`[v0] API Error (Performance for ${id}), using mock fallback`)
        return mockInsights.insights
      }
    },
    enabled: !!id && id !== "7d",
    staleTime: 60000,
    retry: 1,
  })
}
