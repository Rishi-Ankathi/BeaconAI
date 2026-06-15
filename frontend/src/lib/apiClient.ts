/**
 * BeaconAI — API client
 * Thin wrapper around fetch that prepends VITE_API_BASE_URL.
 */

import type {
  ExtractProfileRequest,
  ExtractProfileResponse,
  RecommendRequest,
  RecommendResponse,
  SchemeListResponse,
} from '@/types'

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1'

// -------------------------------------------------------------------------
// Core fetch wrapper
// -------------------------------------------------------------------------

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ detail: response.statusText }))
    throw new Error(error.detail ?? `Request failed: ${response.status}`)
  }

  return response.json() as Promise<T>
}

// -------------------------------------------------------------------------
// Named API calls
// -------------------------------------------------------------------------

export const api = {
  /** Extract a structured profile from a free-text message. */
  extractProfile(message: string): Promise<ExtractProfileResponse> {
    const body: ExtractProfileRequest = { message }
    return request<ExtractProfileResponse>('/profile/extract-profile', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  },

  /** Get rule-based scheme recommendations for a profile. */
  recommend(req: RecommendRequest): Promise<RecommendResponse> {
    return request<RecommendResponse>('/recommend/', {
      method: 'POST',
      body: JSON.stringify(req),
    })
  },

  /** List all active schemes. */
  listSchemes(): Promise<SchemeListResponse> {
    return request<SchemeListResponse>('/schemes/')
  },
}
