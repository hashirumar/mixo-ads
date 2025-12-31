"use client"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { AlertCircle, RefreshCw, Clock } from "lucide-react"
import type { ApiError, RateLimitError } from "@/types/api"

interface ErrorDisplayProps {
  error: ApiError | RateLimitError
  onRetry?: () => void
}

function isRateLimitError(error: ApiError | RateLimitError): error is RateLimitError {
  return "retry_after" in error
}

export function ErrorDisplay({ error, onRetry }: ErrorDisplayProps) {
  const isRateLimit = isRateLimitError(error)

  return (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle className="flex items-center gap-2">
        {error.error}
        {isRateLimit && <Clock className="h-4 w-4" />}
      </AlertTitle>
      <AlertDescription className="mt-2 space-y-2">
        <p>{error.message}</p>
        {isRateLimit && <p className="text-sm">Please retry after {error.retry_after} seconds</p>}
        <p className="text-xs text-muted-foreground">
          Status: {error.status} | {new Date(error.timestamp).toLocaleString()}
        </p>
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry} className="mt-2 bg-transparent" disabled={isRateLimit}>
            <RefreshCw className="mr-2 h-3 w-3" />
            Retry
          </Button>
        )}
      </AlertDescription>
    </Alert>
  )
}
