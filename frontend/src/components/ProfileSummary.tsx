/** Displays extracted UserProfile as a row of chips. */

import { User, MapPin, Briefcase, IndianRupee, Users } from 'lucide-react'
import type { UserProfile } from '@/types'

interface ProfileSummaryProps {
  profile: UserProfile
}

interface Chip {
  icon: React.ReactNode
  label: string
  value: string
}

function formatIncome(income: number): string {
  if (income >= 100000) return `₹${(income / 100000).toFixed(1)}L / yr`
  return `₹${income.toLocaleString('en-IN')} / yr`
}

export function ProfileSummary({ profile }: ProfileSummaryProps) {
  const chips: Chip[] = []

  if (profile.age != null)
    chips.push({ icon: <User size={12} />, label: 'Age', value: `${profile.age} yrs` })

  if (profile.gender)
    chips.push({ icon: <Users size={12} />, label: 'Gender', value: profile.gender })

  if (profile.occupation)
    chips.push({ icon: <Briefcase size={12} />, label: 'Occupation', value: profile.occupation })

  if (profile.state)
    chips.push({ icon: <MapPin size={12} />, label: 'State', value: profile.state })

  if (profile.income != null)
    chips.push({ icon: <IndianRupee size={12} />, label: 'Income', value: formatIncome(profile.income) })

  if (profile.caste_category)
    chips.push({ icon: null, label: 'Category', value: profile.caste_category })

  if (chips.length === 0) return null

  return (
    <div className="glass animate-fade-up" style={{ padding: '20px 24px' }}>
      <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>
        Profile Extracted by AI
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {chips.map(chip => (
          <span key={chip.label} className="profile-chip">
            {chip.icon}
            <span style={{ color: 'var(--text-muted)', marginRight: 2 }}>{chip.label}:</span>
            <span style={{ color: 'var(--primary-light)', fontWeight: 600 }}>{chip.value}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
