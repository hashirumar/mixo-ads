"use client"

import { Sidebar } from "@/components/sidebar"
import { MobileSidebar } from "@/components/mobile-sidebar"
import { KpiCard } from "@/components/kpi-card"
import { PerformanceCharts } from "@/components/performance-charts"
import { useCampaigns, useAggregateInsights } from "@/hooks/use-campaigns"
import { DollarSign, MousePointerClick, TrendingUp, Target } from "lucide-react"
import type { PerformanceMetrics } from "@/types/api"
import { useMemo } from "react"

export default function PerformancePage() {
  const { data: campaigns, isLoading: campaignsLoading } = useCampaigns()
  const { data: insights, isLoading: insightsLoading } = useAggregateInsights()

  const performanceTrendData = useMemo<PerformanceMetrics[]>(() => {
    if (!insights) return []

    const data: PerformanceMetrics[] = []
    const today = new Date()

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)

      const variance = 0.8 + Math.random() * 0.4
      data.push({
        date: date.toISOString().split("T")[0],
        impressions: Math.floor((insights.total_impressions / 7) * variance),
        clicks: Math.floor((insights.total_clicks / 7) * variance),
        conversions: Math.floor((insights.total_conversions / 7) * variance),
        spend: Number.parseFloat(((insights.total_spend / 7) * variance).toFixed(2)),
      })
    }

    return data
  }, [insights])

  const statusDistributionData = useMemo(() => {
    if (!campaigns) return []

    const statusCounts: Record<string, { count: number; total_spend: number }> = {
      active: { count: 0, total_spend: 0 },
      paused: { count: 0, total_spend: 0 },
      completed: { count: 0, total_spend: 0 },
    }

    campaigns.forEach((campaign) => {
      if (statusCounts[campaign.status]) {
        statusCounts[campaign.status].count++
        statusCounts[campaign.status].total_spend += campaign.budget
      }
    })

    return Object.entries(statusCounts)
      .filter(([_, data]) => data.count > 0)
      .map(([status, data]) => ({
        status,
        count: data.count,
        total_spend: data.total_spend,
      }))
  }, [campaigns])

  const totalSpendValue = insights ? "$" + insights.total_spend.toLocaleString() : "$0"
  const avgCtrValue = insights ? insights.avg_ctr.toFixed(2) + "%" : "0%"
  const avgCpcValue = insights ? "$" + insights.avg_cpc.toFixed(2) : "$0"
  const totalConversionsValue = insights ? insights.total_conversions.toLocaleString() : "0"

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <MobileSidebar />

      <main className="flex-1 p-4 mt-12 md:mt-2 md:ml-64 md:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Performance</h1>
          <p className="mt-1 text-muted-foreground">Track campaign performance over time</p>
        </div>

        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            title="Total Spend"
            value={totalSpendValue}
            change={12.5}
            icon={<DollarSign className="h-4 w-4" />}
            isLoading={insightsLoading}
          />
          <KpiCard
            title="Average CTR"
            value={avgCtrValue}
            change={-2.3}
            icon={<MousePointerClick className="h-4 w-4" />}
            isLoading={insightsLoading}
          />
          <KpiCard
            title="Average CPC"
            value={avgCpcValue}
            change={5.1}
            icon={<TrendingUp className="h-4 w-4" />}
            isLoading={insightsLoading}
          />
          <KpiCard
            title="Total Conversions"
            value={totalConversionsValue}
            change={18.7}
            icon={<Target className="h-4 w-4" />}
            isLoading={insightsLoading}
          />
        </div>

        <div>
          <PerformanceCharts
            data={performanceTrendData}
            statusData={statusDistributionData}
            isLoading={insightsLoading || campaignsLoading}
          />
        </div>
      </main>
    </div>
  )
}
