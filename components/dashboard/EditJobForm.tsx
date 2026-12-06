'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

const CATEGORIES = [
  'WordPress Development', 'Web Development', 'Shopify Development', 'Mobile App Development', 'Ecommerce Development',
  'Chatbot Development', 'Automation Experts', 'AI Consultant', 'Claude Experts', 'Vibe Coders',
  'Graphic Designers', 'Web Designers', 'Video Editors', 'Photo Editors', 'Photography', 'Videography', 'Voice Overs',
  'Google Ads Experts', 'SEO Experts', 'Meta Ads Experts', 'Social Media Marketers', 'SEM Specialists', 'Marketing Strategists',
  'Data Analysis', 'Business Analysis', 'Data Entry Specialists', 'Bookkeepers'
]

export default function EditJobForm({ job }: { job: any }) {
  const supabase = createClient()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: job.title ?? '',
    description: job.description ?? '',
    category: job.category ?? CATEGORIES[0],
    budget_min: job.budget_min ?? '',
    budget_max: job.budget_max ?? '',
    deadline: job.deadline ?? '',
    location: job.location ?? 'Remote',
  })

  const inputClass = 'w-full border-2 border-gray-400 rounded-lg p-3 text-black font-bold focus:outline-none focus:ring-2 focus:ring-blue-500'

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (Number(form.budget_max) < Number(form.budget_min)) {
      return toast.error('Max budget cannot be less than min budget')
    }
    setLoading(true)

    const { error } = await supabase
      .from('jobs')
      .update({
        title: form.title,
        description: form.description,
        category: form.category,
        budget_min: Number(form.budget_min),
        budget_max: Number(form.budget_max),
        deadline: form.deadline || null,
        location: form.location,
      })
      .eq('id', job.id)

    setLoading(false)
    if (error) return toast.error(error.message)

    toast.success('Job updated!')
    router.push('/dashboard/client')
    router.refresh()
  }

  return (
    <form onSubmit={submit} className="space-y-5 bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-sm">
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">Job Title</label>
        <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputClass} />
      </div>
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
        <textarea required rows={5} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputClass} />
      </div>
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputClass}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Min Budget</label>
          <input required type="number" min="0" value={form.budget_min} onChange={(e) => setForm({ ...form, budget_min: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Max Budget</label>
          <input required type="number" min="0" value={form.budget_max} onChange={(e) => setForm({ ...form, budget_max: e.target.value })} className={inputClass} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Deadline</label>
          <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Location</label>
          <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={inputClass} />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={() => router.back()} className="flex-1 border-2 border-gray-400 py-3 rounded-lg font-bold text-black hover:bg-gray-50">Cancel</button>
        <button type="submit" disabled={loading} className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </form>
  )
}