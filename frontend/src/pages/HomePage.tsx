/** Home page — hero section + chat-style input. */

import { useState, useRef, type KeyboardEvent } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { BeaconPulse } from '@/components/BeaconPulse'

const EXAMPLES = [
  'I am a 20 year old student from Andhra Pradesh with family income below 8 lakh',
  'I am a 45 year old farmer from Maharashtra with annual income of 1.2 lakh',
  'I am a 28 year old woman from UP, SC category, looking for housing assistance',
  'I am self-employed, 35 years old, income around 3 lakh per year from Delhi',
]

interface HomePageProps {
  onSearch: (message: string) => void
}

export function HomePage({ onSearch }: HomePageProps) {
  const [message, setMessage] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function handleSubmit() {
    if (message.trim().length < 10) return
    onSearch(message.trim())
  }

  function handleKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      handleSubmit()
    }
  }

  function useExample(text: string) {
    setMessage(text)
    textareaRef.current?.focus()
  }

  return (
    <div
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ---- Ambient background orbs ---- */}
      <div aria-hidden style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
      }}>
        <div style={{
          position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)',
          width: 700, height: 700, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', bottom: '-10%', right: '-10%',
          width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)',
        }} />
      </div>

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 680, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36 }}>

        {/* ---- Beacon ---- */}
        <div className="animate-fade-up" style={{ animationDelay: '0s' }}>
          <BeaconPulse
            size="lg"
            icon={
              <Sparkles size={22} color="white" strokeWidth={2} />
            }
          />
        </div>

        {/* ---- Headline ---- */}
        <div className="animate-fade-up" style={{ animationDelay: '0.1s', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 14, padding: '4px 14px', borderRadius: 99, border: '1px solid rgba(99,102,241,0.3)', background: 'rgba(99,102,241,0.08)' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-green)', animation: 'beacon-core 2s ease-in-out infinite' }} />
            <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--primary-light)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              AI-Powered Scheme Discovery
            </span>
          </div>

          <h1
            className="font-display"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: 14 }}
          >
            Find Your{' '}
            <span className="gradient-text">Entitlements</span>
          </h1>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 520 }}>
            Describe yourself in plain language. BeaconAI instantly matches you with government welfare schemes you qualify for.
          </p>
        </div>

        {/* ---- Input card ---- */}
        <div className="animate-fade-up glass-bright" style={{ animationDelay: '0.2s', width: '100%', padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <textarea
            ref={textareaRef}
            id="user-message"
            className="beacon-input"
            rows={4}
            value={message}
            onChange={e => setMessage(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Tell us about yourself — age, occupation, state, income, category…"
            spellCheck={false}
          />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              ⌘ Enter to search
            </span>
            <button
              id="search-btn"
              className="btn-primary"
              onClick={handleSubmit}
              disabled={message.trim().length < 10}
            >
              Find Schemes
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* ---- Example prompts ---- */}
        <div className="animate-fade-up" style={{ animationDelay: '0.3s', width: '100%' }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10, textAlign: 'center' }}>
            Try an example
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {EXAMPLES.map((ex, i) => (
              <button
                key={i}
                onClick={() => useExample(ex)}
                style={{
                  textAlign: 'left', padding: '11px 16px', borderRadius: 10,
                  background: 'rgba(13,21,40,0.5)', border: '1px solid var(--border)',
                  color: 'var(--text-secondary)', fontSize: '0.825rem', cursor: 'pointer',
                  transition: 'all 0.2s ease', lineHeight: 1.4,
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'var(--border-bright)'
                  el.style.color = 'var(--text-primary)'
                  el.style.background = 'rgba(99,102,241,0.06)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'var(--border)'
                  el.style.color = 'var(--text-secondary)'
                  el.style.background = 'rgba(13,21,40,0.5)'
                }}
              >
                "{ex}"
              </button>
            ))}
          </div>
        </div>

        {/* ---- Footer note ---- */}
        <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'center' }}>
          BeaconAI uses AI to extract your profile, then matches it against a curated scheme database.
        </p>
      </div>
    </div>
  )
}
