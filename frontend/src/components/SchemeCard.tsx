/** SchemeCard — renders a single scored scheme recommendation. */

import {
  CheckCircle2, ExternalLink, ChevronDown, ChevronUp,
  FileText, Star, Info, BookOpen
} from 'lucide-react'
import { useState } from 'react'
import type { ScoredScheme } from '@/types'

// -------------------------------------------------------------------------
// Category metadata
// -------------------------------------------------------------------------

const CATEGORY_META: Record<string, { label: string; color: string; bg: string }> = {
  education:          { label: 'Education',          color: '#38bdf8', bg: 'rgba(56,189,248,0.1)'  },
  health:             { label: 'Health',             color: '#34d399', bg: 'rgba(52,211,153,0.1)'  },
  agriculture:        { label: 'Agriculture',        color: '#86efac', bg: 'rgba(134,239,172,0.1)' },
  housing:            { label: 'Housing',            color: '#fbbf24', bg: 'rgba(251,191,36,0.1)'  },
  employment:         { label: 'Employment',         color: '#a78bfa', bg: 'rgba(167,139,250,0.1)' },
  'women-welfare':    { label: 'Women Welfare',      color: '#f472b6', bg: 'rgba(244,114,182,0.1)' },
  'child-welfare':    { label: 'Child Welfare',      color: '#fb923c', bg: 'rgba(251,146,60,0.1)'  },
  'senior-citizens':  { label: 'Senior Citizens',    color: '#94a3b8', bg: 'rgba(148,163,184,0.1)' },
  disability:         { label: 'Disability',         color: '#67e8f9', bg: 'rgba(103,232,249,0.1)' },
  'financial-inclusion': { label: 'Finance',         color: '#4ade80', bg: 'rgba(74,222,128,0.1)'  },
  other:              { label: 'Other',              color: '#6366f1', bg: 'rgba(99,102,241,0.1)'  },
}

function getCategoryMeta(category: string) {
  return CATEGORY_META[category] ?? CATEGORY_META.other
}

// -------------------------------------------------------------------------
// Score to percentage (max possible score ≈ 105)
// -------------------------------------------------------------------------
const MAX_SCORE = 105

function scoreToPercent(score: number) {
  return Math.min(100, Math.round((score / MAX_SCORE) * 100))
}

function scoreToLabel(pct: number): { label: string; color: string } {
  if (pct >= 80) return { label: 'Excellent Match', color: 'var(--accent-green)' }
  if (pct >= 55) return { label: 'Good Match',      color: 'var(--accent)' }
  return             { label: 'Partial Match',      color: 'var(--accent-amber)' }
}

// -------------------------------------------------------------------------
// Component
// -------------------------------------------------------------------------

interface SchemeCardProps {
  item: ScoredScheme
  rank: number
}

export function SchemeCard({ item, rank }: SchemeCardProps) {
  const [expanded, setExpanded] = useState(false)
  const { scheme, score, match_reasons } = item
  const cat    = getCategoryMeta(scheme.category)
  const pct    = scoreToPercent(score)
  const rating = scoreToLabel(pct)

  return (
    <div className="scheme-card">
      {/* ---- Header ---- */}
      <div style={{ padding: '20px 24px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
          {/* Rank + category */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span
              style={{
                width: 28, height: 28, borderRadius: '50%',
                background: 'linear-gradient(135deg,var(--primary),var(--accent))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.72rem', fontWeight: 700, color: 'white', flexShrink: 0,
              }}
            >
              {rank}
            </span>
            <span
              className="category-badge"
              style={{ color: cat.color, background: cat.bg }}
            >
              {cat.label}
            </span>
            {scheme.state && (
              <span className="category-badge" style={{ color: 'var(--accent-amber)', background: 'rgba(245,158,11,0.1)' }}>
                {scheme.state}
              </span>
            )}
          </div>

          {/* Score pill */}
          <span
            style={{
              fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px',
              borderRadius: 99, color: rating.color,
              background: `${rating.color}18`, border: `1px solid ${rating.color}40`,
              flexShrink: 0,
            }}
          >
            {rating.label}
          </span>
        </div>

        {/* Scheme name */}
        <h3
          className="font-display"
          style={{ marginTop: 12, fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}
        >
          {scheme.name}
        </h3>

        {scheme.ministry && (
          <p style={{ marginTop: 4, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {scheme.ministry}
          </p>
        )}

        {/* Score bar */}
        <div style={{ marginTop: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>Match Score</span>
            <span style={{ fontSize: '0.7rem', color: rating.color, fontWeight: 700 }}>{pct}%</span>
          </div>
          <div className="score-bar-track">
            <div className="score-bar-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      {/* ---- Description ---- */}
      <div style={{ padding: '0 24px 16px', borderTop: '1px solid rgba(99,102,241,0.08)' }}>
        <p style={{ paddingTop: 16, fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          {scheme.description}
        </p>
      </div>

      {/* ---- Benefits ---- */}
      <Section icon={<Star size={14} />} title="Key Benefits" color="var(--accent-green)">
        <ul style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingLeft: 0, listStyle: 'none' }}>
          {scheme.benefits.map((b, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              <CheckCircle2 size={14} color="var(--accent-green)" style={{ marginTop: 3, flexShrink: 0 }} />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{b}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---- Why You Match ---- */}
      {match_reasons.length > 0 && (
        <Section icon={<Info size={14} />} title="Why You Match" color="var(--primary-light)">
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingLeft: 0, listStyle: 'none' }}>
            {match_reasons.map((r, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <span style={{ color: 'var(--primary-light)', fontSize: '0.75rem', marginTop: 3, flexShrink: 0 }}>✦</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{r}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* ---- Expand toggle ---- */}
      <button
        onClick={() => setExpanded(e => !e)}
        style={{
          width: '100%', padding: '12px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          background: 'transparent', border: 'none', borderTop: '1px solid rgba(99,102,241,0.08)',
          color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 500, cursor: 'pointer',
          transition: 'color 0.2s, background 0.2s',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; (e.currentTarget as HTMLElement).style.background = 'rgba(99,102,241,0.04)' }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'; (e.currentTarget as HTMLElement).style.background = 'transparent' }}
      >
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        {expanded ? 'Hide details' : 'View eligibility & documents'}
      </button>

      {/* ---- Expanded section ---- */}
      {expanded && (
        <>
          {/* Eligibility */}
          <Section icon={<BookOpen size={14} />} title="Eligibility Criteria" color="var(--accent-amber)">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                scheme.eligibility.min_age != null || scheme.eligibility.max_age != null
                  ? `Age: ${scheme.eligibility.min_age ?? '0'}–${scheme.eligibility.max_age ?? 'No limit'} years`
                  : null,
                scheme.eligibility.gender && scheme.eligibility.gender !== 'all'
                  ? `Gender: ${scheme.eligibility.gender}`
                  : null,
                scheme.eligibility.income_limit_annual != null
                  ? `Max annual income: ₹${scheme.eligibility.income_limit_annual.toLocaleString('en-IN')}`
                  : null,
                scheme.eligibility.occupation
                  ? `Occupation: ${scheme.eligibility.occupation}`
                  : null,
                scheme.eligibility.caste_categories.length > 0
                  ? `Caste categories: ${scheme.eligibility.caste_categories.join(', ')}`
                  : null,
                scheme.eligibility.additional ?? null,
              ]
                .filter(Boolean)
                .map((line, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <span style={{ color: 'var(--accent-amber)', flexShrink: 0, marginTop: 3 }}>›</span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{line}</span>
                  </div>
                ))
              }
            </div>
          </Section>

          {/* Required Documents */}
          {scheme.required_documents && scheme.required_documents.length > 0 && (
            <Section icon={<FileText size={14} />} title="Required Documents" color="var(--accent)">
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 5, listStyle: 'none', paddingLeft: 0 }}>
                {scheme.required_documents.map((doc, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 3 }}>□</span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{doc}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </>
      )}

      {/* ---- CTA ---- */}
      {scheme.application_url && (
        <div style={{ padding: '16px 24px', borderTop: '1px solid rgba(99,102,241,0.08)' }}>
          <a
            href={scheme.application_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ width: '100%', textDecoration: 'none', fontSize: '0.875rem' }}
          >
            Apply Now
            <ExternalLink size={14} />
          </a>
        </div>
      )}
    </div>
  )
}

// -------------------------------------------------------------------------
// Section helper
// -------------------------------------------------------------------------

function Section({
  icon, title, color, children,
}: {
  icon: React.ReactNode
  title: string
  color: string
  children: React.ReactNode
}) {
  return (
    <div style={{ padding: '14px 24px', borderTop: '1px solid rgba(99,102,241,0.08)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
        <span style={{ color }}>{icon}</span>
        <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.09em', color }}>
          {title}
        </span>
      </div>
      {children}
    </div>
  )
}
