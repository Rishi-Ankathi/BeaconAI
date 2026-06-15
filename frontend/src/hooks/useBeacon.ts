/**
 * useBeacon — orchestrates the profile extraction + recommendation flow.
 *
 * Step 1: POST /profile/extract-profile
 * Step 2: POST /recommend/
 */

import { useState, useCallback } from 'react'
import { api } from '@/lib/apiClient'
import type { RecommendResponse, LoadingStep } from '@/types'

type Status = 'idle' | 'loading' | 'success' | 'error'

const INITIAL_STEPS: LoadingStep[] = [
  { id: 'extract', label: 'Analysing your profile with AI…', done: false },
  { id: 'match',   label: 'Matching against scheme database…', done: false },
]

export function useBeacon() {
  const [status, setStatus] = useState<Status>('idle')
  const [result, setResult] = useState<RecommendResponse | null>(null)
  const [error, setError]   = useState<string | null>(null)
  const [steps, setSteps]   = useState<LoadingStep[]>(INITIAL_STEPS)

  const markStepDone = (id: string) => {
    setSteps(prev =>
      prev.map(s => (s.id === id ? { ...s, done: true } : s))
    )
  }

  const search = useCallback(async (message: string) => {
    setStatus('loading')
    setError(null)
    setResult(null)
    setSteps(INITIAL_STEPS)

    try {
      // Step 1 — extract profile
      const { profile } = await api.extractProfile(message)
      markStepDone('extract')

      // Step 2 — recommend
      const recommendation = await api.recommend({ profile })
      markStepDone('match')

      setResult(recommendation)
      setStatus('success')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setStatus('error')
    }
  }, [])

  const reset = useCallback(() => {
    setStatus('idle')
    setResult(null)
    setError(null)
    setSteps(INITIAL_STEPS)
  }, [])

  return { status, result, error, steps, search, reset }
}
