import type { Campaign, InsightsResponse, PerformanceResponse } from "@/types/api"

export interface CampaignWithMetrics extends Campaign {
  spend: number
  impressions: number
  clicks: number
  conversions: number
  ctr: number
  cpc: number
}

export const mockCampaigns: CampaignWithMetrics[] = [
  {
    id: "camp_001",
    name: "Summer Sale - Meta",
    brand_id: "brand_001",
    status: "active",
    budget: 5000,
    daily_budget: 500,
    platforms: ["meta"],
    created_at: "2025-11-01T10:00:00Z",
    spend: 3421.5,
    impressions: 45230,
    clicks: 1245,
    conversions: 67,
    ctr: 2.75,
    cpc: 2.75,
  },
  {
    id: "camp_002",
    name: "Product Launch - Google",
    brand_id: "brand_001",
    status: "active",
    budget: 8000,
    daily_budget: 800,
    platforms: ["google"],
    created_at: "2025-11-05T08:30:00Z",
    spend: 5678.25,
    impressions: 89450,
    clicks: 3456,
    conversions: 234,
    ctr: 3.86,
    cpc: 1.64,
  },
  {
    id: "camp_003",
    name: "Brand Awareness - Multi",
    brand_id: "brand_002",
    status: "paused",
    budget: 3000,
    daily_budget: 300,
    platforms: ["meta", "google"],
    created_at: "2025-10-15T14:20:00Z",
    spend: 1890.75,
    impressions: 67890,
    clicks: 1234,
    conversions: 89,
    ctr: 1.82,
    cpc: 1.53,
  },
  {
    id: "camp_004",
    name: "Holiday Special",
    brand_id: "brand_001",
    status: "completed",
    budget: 10000,
    daily_budget: 1000,
    platforms: ["meta", "google", "tiktok"],
    created_at: "2024-12-01T09:00:00Z",
    spend: 9876.5,
    impressions: 234560,
    clicks: 8901,
    conversions: 756,
    ctr: 3.79,
    cpc: 1.11,
  },
  {
    id: "camp_005",
    name: "Email Retargeting",
    brand_id: "brand_003",
    status: "active",
    budget: 4000,
    daily_budget: 400,
    platforms: ["meta"],
    created_at: "2025-11-10T11:45:00Z",
    spend: 2345.75,
    impressions: 54320,
    clicks: 2134,
    conversions: 178,
    ctr: 3.93,
    cpc: 1.1,
  },
]

export const mockInsights: InsightsResponse = {
  insights: {
    timestamp: "2025-11-22T14:00:00Z",
    total_campaigns: 14,
    active_campaigns: 8,
    paused_campaigns: 4,
    completed_campaigns: 2,
    total_impressions: 350000,
    total_clicks: 15000,
    total_conversions: 750,
    total_spend: 28500.5,
    avg_ctr: 4.29,
    avg_cpc: 1.9,
    avg_conversion_rate: 5,
  },
}

export const mockPerformance: PerformanceResponse = {
  success: true,
  period: "7d",
  data: [
    { date: "2025-12-25", impressions: 82145, clicks: 2567, conversions: 198, spend: 1823.45 },
    { date: "2025-12-26", impressions: 89234, clicks: 2789, conversions: 223, spend: 1945.32 },
    { date: "2025-12-27", impressions: 94567, clicks: 3012, conversions: 267, spend: 2156.78 },
    { date: "2025-12-28", impressions: 85678, clicks: 2654, conversions: 234, spend: 1897.23 },
    { date: "2025-12-29", impressions: 97890, clicks: 3123, conversions: 289, spend: 2234.56 },
    { date: "2025-12-30", impressions: 91234, clicks: 2923, conversions: 256, spend: 2089.45 },
    { date: "2025-12-31", impressions: 65237, clicks: 1913, conversions: 122, spend: 1439.28 },
  ],
}
