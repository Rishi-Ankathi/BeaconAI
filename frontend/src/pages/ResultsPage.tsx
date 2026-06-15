/** Results page — profile summary + grid of scheme cards. */

import { ArrowLeft, Search, AlertTriangle } from 'lucide-react'
import { ProfileSummary } from '@/components/ProfileSummary'
import { SchemeCard } from '@/components/SchemeCard'
import type { RecommendResponse } from '@/types'

interface ResultsPageProps {
  result: RecommendResponse
  onBack: () => void
  onNewSearch: (message: string) => void
}

export function ResultsPage({ result, onBack }: ResultsPageProps) {
  const { profile, recommendations, total } = result

  return (
    <div style={{ minHeight: '100svh', display: 'flex', flexDirection: 'column' }}>

      {/* ---- Top nav bar ---- */}
      <header
        style={{
          position: 'sticky', top: 0, zIndex: 50,
          background: 'rgba(6,11,24,0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
          padding: '14px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button id="back-btn" className="btn-ghost" onClick={onBack}>
            <ArrowLeft size={14} />
            Back
          </button>
          <span
            className="font-display gradient-text"
            style={{ fontSize: '1.1rem', fontWeight: 700 }}
          >
            BeaconAI
          </span>
        </div>

        <button id="new-search-btn" className="btn-ghost" onClick={onBack}>
          <Search size={13} />
          New Search
        </button>
      </header>

      {/* ---- Main content ---- */}
      <main style={{ flex: 1, padding: '32px 20px', maxWidth: 860, margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: 28 }}>

        {/* Headline */}
        <div className="animate-fade-up">
          <h1 className="font-display" style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 800 }}>
            {total > 0 ? (
              <>
                <span className="gradient-text">{total} Scheme{total !== 1 ? 's' : ''}</span>
                {' '}Found For You
              </>
            ) : (
              'No matching schemes found'
            )}
          </h1>
          <p style={{ marginTop: 6, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            {total > 0
              ? 'Ranked by eligibility match score. Expand each card for full details.'
              : 'Try broadening your description — mention your state, income, or occupation.'}
          </p>
        </div>

        {/* Profile chips */}
        <ProfileSummary profile={profile} />

        {/* Empty state */}
        {total === 0 && (
          <div
            className="glass animate-fade-up"
            style={{ padding: '40px 24px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}
          >
            <AlertTriangle size={32} color="var(--accent-amber)" />
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              No schemes matched your current profile. The database may need richer data, or your profile details may be outside the eligibility criteria of listed schemes.
            </p>
            <button className="btn-primary" onClick={onBack} style={{ marginTop: 8 }}>
              Try a Different Description
            </button>
          </div>
        )}

        {/* Scheme cards grid */}
        {recommendations.length > 0 && (
          <div style={{ display: 'grid', gap: 20 }}>
            {recommendations.map((item, idx) => (
              <SchemeCard key={item.scheme.id} item={item} rank={idx + 1} />
            ))}
          </div>
        )}

        {/* Footer */}
        <p style={{ textAlign: 'center', fontSize: '0.72rem', color: 'var(--text-muted)', paddingTop: 8 }}>
          Scheme data is for informational purposes. Always verify eligibility on official government portals.
        </p>
      </main>
    </div>
  )
}
