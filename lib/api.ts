import type {
  CampaignsResponse,
  InsightsResponse,
  SingleCampaignInsightsResponse,
  ApiError,
  RateLimitError,
} from "@/types/api"

const BASE_URL = "https://mixo-fe-backend-task.vercel.app"

export class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string = BASE_URL) {
    this.baseUrl = baseUrl
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    const isJson = response.headers.get("content-type")?.includes("application/json")
    const data = isJson ? await response.json() : {}

    if (!response.ok) {
      if (response.status === 429) {
        throw data as RateLimitError
      }
      throw data as ApiError
    }
    return data as T
  }

  async getCampaigns(): Promise<CampaignsResponse> {
    const res = await fetch(`${this.baseUrl}/campaigns`)
    return this.handleResponse<CampaignsResponse>(res)
  }

  async getAggregateInsights(): Promise<InsightsResponse> {
    const res = await fetch(`${this.baseUrl}/campaigns/insights`)
    return this.handleResponse<InsightsResponse>(res)
  }

  async getCampaignInsights(id: string): Promise<SingleCampaignInsightsResponse> {
    const res = await fetch(`${this.baseUrl}/campaigns/${id}/insights`)
    return this.handleResponse<SingleCampaignInsightsResponse>(res)
  }

  createLiveStream(id: string, onData: (data: any) => void, onError: (err: any) => void) {
    const eventSource = new EventSource(`${this.baseUrl}/campaigns/${id}/insights/stream`)

    eventSource.onmessage = (event) => {
      onData(JSON.parse(event.data))
    }

    eventSource.onerror = (err) => {
      console.warn("[v0] SSE connection error, falling back to polling")
      onError(err)
      eventSource.close()
    }

    return eventSource
  }
}

export const apiClient = new ApiClient()
