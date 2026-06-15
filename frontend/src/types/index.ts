/**
 * Shared TypeScript types for BeaconAI.
 * Mirror the Pydantic models in backend/app/models/.
 */

// -------------------------------------------------------------------------
// Scheme
// -------------------------------------------------------------------------

export interface EligibilityCriteria {
  min_age?: number | null
  max_age?: number | null
  gender?: string | null
  income_limit_annual?: number | null
  caste_categories: string[]
  occupation?: string | null
  additional?: string | null
}

export interface Scheme {
  id: string
  name: string
  ministry?: string | null
  category: string
  state?: string | null
  description: string
  benefits: string[]
  required_documents: string[]
  eligibility: EligibilityCriteria
  application_url?: string | null
  tags: string[]
  is_active: boolean
}

export interface SchemeListResponse {
  schemes: Scheme[]
  total: number
}

// -------------------------------------------------------------------------
// User Profile
// -------------------------------------------------------------------------

export interface UserProfile {
  age?: number | null
  occupation?: string | null
  state?: string | null
  income?: number | null
  gender?: string | null
  caste_category?: string | null
}

// -------------------------------------------------------------------------
// Extract Profile
// -------------------------------------------------------------------------

export interface ExtractProfileRequest {
  message: string
}

export interface ExtractProfileResponse {
  profile: UserProfile
}

// -------------------------------------------------------------------------
// Recommend
// -------------------------------------------------------------------------

export interface ScoredScheme {
  scheme: Scheme
  score: number
  match_reasons: string[]
}

export interface RecommendRequest {
  profile: UserProfile
}

export interface RecommendResponse {
  profile: UserProfile
  recommendations: ScoredScheme[]
  total: number
}

// -------------------------------------------------------------------------
// Chat (legacy)
// -------------------------------------------------------------------------

export interface ChatRequest {
  message: string
  conversation_id?: string
}

export interface ChatResponse {
  reply: string
  conversation_id: string
}

// -------------------------------------------------------------------------
// App State
// -------------------------------------------------------------------------

export type AppView = 'home' | 'loading' | 'results'

export interface LoadingStep {
  id: string
  label: string
  done: boolean
}
