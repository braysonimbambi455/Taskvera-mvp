import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatKES(amount: number) {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
  }).format(amount)
}

export function timeAgo(date: string) {
  const diff = Date.now() - new Date(date).getTime()
  const days = Math.floor(diff / 86400000)
  if (days > 0) return `${days}d ago`
  const hours = Math.floor(diff / 3600000)
  if (hours > 0) return `${hours}h ago`
  const mins = Math.floor(diff / 60000)
  if (mins > 0) return `${mins}m ago`
  return 'Just now'
}

// NEW: Formats job budgets based on rate type.
// - fixed:    "KES 5,000 – KES 15,000"
// - hourly:   "KES 500 – KES 1,200/hr"
// - monthly:  "KES 30,000 – KES 60,000/mo"
export function formatJobRate(job: {
  rate_type?: string | null
  budget_min: number
  budget_max: number
}) {
  const suffix =
    job.rate_type === 'hourly' ? '/hr'
    : job.rate_type === 'monthly' ? '/mo'
    : ''

  return `${formatKES(job.budget_min)} – ${formatKES(job.budget_max)}${suffix}`
}