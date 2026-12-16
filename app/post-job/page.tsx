'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

export default function PostJob() {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)

  // Job type: short_term (default) or long_term
  const [jobType, setJobType] = useState<'short_term' | 'long_term'>('short_term')

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Web Development',
    budget_min: '',
    budget_max: '',
    deadline: '',
    location: 'Remote',
    rate_type: 'fixed' as 'fixed' | 'hourly' | 'monthly',
    duration_months: '',
  })

  const inputClass =
    'w-full border-2 border-gray-400 rounded-lg p-3 text-black font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500'

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/login')
    })
  }, [supabase, router])

  async function submit(e: React.FormEvent) {
    e.preventDefault()

    // Only validate budget if both fields are filled out
    if (form.budget_min && form.budget_max) {
      if (Number(form.budget_max) < Number(form.budget_min)) {
        return toast.error('Max budget cannot be less than min budget')
      }
    }

    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setLoading(false)
      return router.push('/login')
    }

    // For short-term jobs, force rate_type to 'fixed'.
    // For long-term jobs, use whatever the user picked (hourly or monthly).
    const finalRateType = jobType === 'short_term' ? 'fixed' : form.rate_type

    const { error } = await supabase.from('jobs').insert({
      client_id: user.id,
      title: form.title,
      description: form.description,
      category: form.category,
      budget_min: form.budget_min ? Number(form.budget_min) : null,
      budget_max: form.budget_max ? Number(form.budget_max) : null,
      deadline: jobType === 'short_term' ? (form.deadline || null) : null,
      location: form.location,
      // NEW: long-term fields
      job_type: jobType,
      rate_type: finalRateType,
      duration_months:
        jobType === 'long_term' && form.duration_months
          ? Number(form.duration_months)
          : null,
    })

    setLoading(false)
    if (error) return toast.error(error.message)

    toast.success('Job posted successfully!')
    window.location.href = '/dashboard/client'
  }

  // Dynamic label for the budget fields depending on job type + rate type
  const rateLabel =
    jobType === 'long_term'
      ? form.rate_type === 'hourly'
        ? 'Hourly Rate'
        : 'Monthly Rate'
      : 'Budget'

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-extrabold text-black mb-2">Post a New Job</h1>
      <p className="text-gray-700 font-bold mb-6">
        Choose whether this is a one-off project or an ongoing engagement.
      </p>

      {/* Job type toggle */}
      <div className="grid grid-cols-2 gap-2 bg-gray-200 p-1 rounded-lg mb-6">
        {(['short_term', 'long_term'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setJobType(t)
              if (t === 'short_term') {
                // Reset long-term-specific values
                setForm({ ...form, rate_type: 'fixed', duration_months: '' })
              } else if (form.rate_type === 'fixed') {
                // Default long-term to monthly retainer
                setForm({ ...form, rate_type: 'monthly' })
              }
            }}
            className={`py-2 rounded-md font-bold transition ${
              jobType === t
                ? 'bg-white shadow text-emerald-700'
                : 'text-gray-700 hover:text-black'
            }`}
          >
            {t === 'short_term' ? '📌 Short-term Project' : '⏳ Long-term Job'}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="space-y-5 bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-sm">

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Job Title</label>
          <input
            required
            placeholder={
              jobType === 'long_term'
                ? 'e.g. Ongoing WordPress maintenance for our blog'
                : 'e.g. Need a WordPress expert to fix my theme'
            }
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
          <textarea
            required
            rows={5}
            placeholder={
              jobType === 'long_term'
                ? 'Describe the ongoing responsibilities, expected weekly hours, and what success looks like...'
                : 'Describe the project, deliverables, and requirements...'
            }
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Category / Expertise Area</label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={inputClass}
          >
            <optgroup label="Development & Technology">
              <option value="WordPress Development">WordPress Development</option>
              <option value="Web Development">Web Development</option>
              <option value="Shopify Development">Shopify Development</option>
              <option value="Mobile App Development">Mobile App Development</option>
              <option value="Ecommerce Development">Ecommerce Development</option>
            </optgroup>

            <optgroup label="Automation & AI Solutions">
              <option value="Chatbot Development">Chatbot Development</option>
              <option value="Automation Experts">Automation Experts</option>
              <option value="AI Consultant">AI Consultant</option>
              <option value="Claude Experts">Claude Experts</option>
              <option value="Vibe Coders">Vibe Coders</option>
            </optgroup>

            <optgroup label="Creative & Media">
              <option value="Graphic Designers">Graphic Design</option>
              <option value="Web Designers">Web Design</option>
              <option value="Video Editors">Video Editing</option>
              <option value="Photo Editors">Photo Editing</option>
              <option value="Photography">Photography</option>
              <option value="Videography">Videography</option>
              <option value="Voice Overs">Voice Overs</option>
            </optgroup>

            <optgroup label="Digital Marketing & Advertising">
              <option value="Google Ads Experts">Google Ads Experts</option>
              <option value="SEO Experts">SEO Experts</option>
              <option value="Meta Ads Experts">Meta Ads Experts</option>
              <option value="Social Media Marketers">Social Media Marketers</option>
              <option value="SEM Specialists">SEM Specialists</option>
              <option value="Marketing Strategists">Marketing Strategists</option>
            </optgroup>

            <optgroup label="Data & Business Intelligence">
              <option value="Data Analysis">Data Analysis</option>
              <option value="Business Analysis">Business Analysis</option>
              <option value="Data Entry Specialists">Data Entry Specialists</option>
              <option value="Bookkeepers">Bookkeepers</option>
            </optgroup>
          </select>
        </div>

        {/* Payment structure — only for long-term jobs */}
        {jobType === 'long_term' && (
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              Payment Structure
            </label>
            <select
              value={form.rate_type}
              onChange={(e) =>
                setForm({ ...form, rate_type: e.target.value as 'hourly' | 'monthly' })
              }
              className={inputClass}
            >
              <option value="hourly">Hourly Rate</option>
              <option value="monthly">Monthly Retainer</option>
            </select>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              {rateLabel} Min (KES){' '}
              <span className="text-gray-400 font-normal">(Optional)</span>
            </label>
            <input
              type="number"
              min="0"
              placeholder={jobType === 'long_term' ? 'e.g. 500' : 'e.g. 5000'}
              value={form.budget_min}
              onChange={(e) => setForm({ ...form, budget_min: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              {rateLabel} Max (KES){' '}
              <span className="text-gray-400 font-normal">(Optional)</span>
            </label>
            <input
              type="number"
              min="0"
              placeholder={jobType === 'long_term' ? 'e.g. 1200' : 'e.g. 15000'}
              value={form.budget_max}
              onChange={(e) => setForm({ ...form, budget_max: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        {/* Short-term: deadline. Long-term: duration */}
        {jobType === 'short_term' ? (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Deadline (Optional)
              </label>
              <input
                type="date"
                value={form.deadline}
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Location</label>
              <input
                placeholder="e.g. Remote or Nairobi"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Duration in Months{' '}
                <span className="text-gray-400 font-normal">(Optional)</span>
              </label>
              <input
                type="number"
                min="1"
                placeholder="e.g. 3 (leave blank for ongoing)"
                value={form.duration_months}
                onChange={(e) => setForm({ ...form, duration_months: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Location</label>
              <input
                placeholder="e.g. Remote or Nairobi"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        )}

        <button
          disabled={loading}
          className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 disabled:opacity-50 transition shadow-md mt-4"
        >
          {loading ? 'Posting Job...' : 'Post Job'}
        </button>
      </form>
    </div>
  )
}