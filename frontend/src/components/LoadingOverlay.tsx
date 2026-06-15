/** Full-page loading overlay shown during the two-step API flow. */

import { CheckCircle2, Loader2 } from 'lucide-react'
import { BeaconPulse } from './BeaconPulse'
import type { LoadingStep } from '@/types'

interface LoadingOverlayProps {
  steps: LoadingStep[]
}

export function LoadingOverlay({ steps }: LoadingOverlayProps) {
  const completedCount = steps.filter(s => s.done).length
  const progressPct    = Math.round((completedCount / steps.length) * 100)

  return (
    <div
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        gap: 40,
      }}
    >
      {/* Beacon */}
      <BeaconPulse
        size="lg"
        icon={
          <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <circle cx={11} cy={11} r={8} />
            <line x1={21} y1={21} x2={16.65} y2={16.65} />
          </svg>
        }
      />

      {/* Label */}
      <div style={{ textAlign: 'center' }}>
        <h2
          className="font-display gradient-text"
          style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: 8 }}
        >
          Scanning Schemes
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Hang tight — BeaconAI is working for you
        </p>
      </div>

      {/* Steps */}
      <div
        className="glass"
        style={{ width: '100%', maxWidth: 420, padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}
      >
        {steps.map((step, idx) => {
          const isActive = !step.done && (idx === 0 || steps[idx - 1]?.done)
          return (
            <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {step.done ? (
                <CheckCircle2 size={20} color="var(--accent-green)" strokeWidth={2.5} />
              ) : isActive ? (
                <Loader2 size={20} color="var(--primary-light)" strokeWidth={2.5} style={{ animation: 'spin 1s linear infinite' }} />
              ) : (
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  border: '2px solid var(--text-muted)', flexShrink: 0,
                }} />
              )}
              <span style={{
                fontSize: '0.9rem',
                color: step.done ? 'var(--accent-green)' : isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                fontWeight: isActive || step.done ? 500 : 400,
                transition: 'color 0.3s ease',
              }}>
                {step.label}
              </span>
            </div>
          )
        })}

        {/* Progress bar */}
        <div style={{ marginTop: 8 }}>
          <div className="score-bar-track">
            <div
              className="score-bar-fill"
              style={{ width: `${progressPct}%`, transition: 'width 0.6s var(--ease-out)' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
