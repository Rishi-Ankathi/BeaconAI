/**
 * BeaconAI App — state machine root
 *
 * Views:
 *   home    → input + examples
 *   loading → animated steps
 *   results → profile + scheme cards
 *   error   → (inline in home)
 */

import { useBeacon } from '@/hooks/useBeacon'
import { HomePage } from '@/pages/HomePage'
import { ResultsPage } from '@/pages/ResultsPage'
import { LoadingOverlay } from '@/components/LoadingOverlay'
import './App.css'

export default function App() {
  const { status, result, error, steps, search, reset } = useBeacon()

  if (status === 'loading') {
    return <LoadingOverlay steps={steps} />
  }

  if (status === 'success' && result) {
    return (
      <ResultsPage
        result={result}
        onBack={reset}
        onNewSearch={search}
      />
    )
  }

  // idle or error → home
  return (
    <div>
      <HomePage onSearch={search} />
      {(status === 'error' && error) && (
        <div
          style={{
            position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
            zIndex: 100, background: 'rgba(244,63,94,0.15)',
            border: '1px solid rgba(244,63,94,0.4)',
            borderRadius: 12, padding: '14px 24px',
            color: '#fb7185', fontSize: '0.875rem', fontWeight: 500,
            backdropFilter: 'blur(12px)', maxWidth: 480, textAlign: 'center',
          }}
        >
          ⚠️ {error}
        </div>
      )}
    </div>
  )
}
