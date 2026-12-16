'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import { deleteJob, toggleJobStatus } from '@/app/dashboard/client/job-actions'
import { Edit, Trash2, Power, Eye } from 'lucide-react'
import { formatKES, formatJobRate } from '@/lib/utils'
import JobTypeBadge from '@/components/jobs/JobTypeBadge'

export default function ManageJobs({ jobs }: { jobs: any[] }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [filter, setFilter] = useState<'all' | 'open' | 'closed'>('all')

  const filteredJobs = jobs.filter(j => {
    if (filter === 'all') return true
    if (filter === 'open') return j.status === 'open'
    if (filter === 'closed') return j.status !== 'open'
    return true
  })

  function handleDelete(jobId: string, title: string) {
    if (!confirm(`⚠️ PERMANENTLY DELETE "${title}"?\n\nThis will also delete any proposals and cannot be undone.`)) return
    startTransition(async () => {
      const res = await deleteJob(jobId)
      if (res.error) toast.error(res.error)
      else {
        toast.success('Job deleted')
        router.refresh()
      }
    })
  }

  function handleToggle(jobId: string, currentStatus: string, title: string) {
    const action = currentStatus === 'open' ? 'Deactivate' : 'Reactivate'
    if (!confirm(`Are you sure you want to ${action} "${title}"?`)) return
    startTransition(async () => {
      const res = await toggleJobStatus(jobId, currentStatus)
      if (res.error) toast.error(res.error)
      else {
        toast.success(`Job ${action.toLowerCase()}d`)
        router.refresh()
      }
    })
  }

  return (
    <div className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden mt-10 shadow-sm">
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="font-extrabold text-black text-lg">Manage Your Jobs</h2>
          <p className="text-sm text-gray-600 font-medium">Edit, deactivate, or delete jobs you have posted.</p>
        </div>
        <div className="flex gap-2">
          {(['all', 'open', 'closed'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg font-bold text-xs uppercase tracking-wider transition ${
                filter === f ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-gray-700 border border-gray-300'
              }`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-800 font-bold text-sm">
              <th className="p-4 border-b">Job Title</th>
              <th className="p-4 border-b">Status</th>
              <th className="p-4 border-b">Rate / Budget</th>
              <th className="p-4 border-b text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredJobs.map((job) => {
              const isLongTerm = job.job_type === 'long_term'
              const hasBudget = job.budget_min != null && job.budget_max != null

              const rateLabel = isLongTerm
                ? job.rate_type === 'hourly' ? 'Hourly Rate' : 'Monthly Rate'
                : 'Budget'

              const rateDisplay = hasBudget
                ? formatJobRate({
                    rate_type: job.rate_type,
                    budget_min: Number(job.budget_min),
                    budget_max: Number(job.budget_max),
                  })
                : 'Negotiable'

              return (
                <tr key={job.id} className="hover:bg-gray-50 transition">
                  <td className="p-4">
                    <div className="font-bold text-black">{job.title}</div>
                    <div className="text-xs text-gray-500 font-medium flex items-center gap-2 mt-1 flex-wrap">
                      <span>{job.category}</span>
                      <JobTypeBadge type={job.job_type} />
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded-md font-bold uppercase ${
                      job.status === 'open' ? 'bg-green-100 text-green-800' :
                      job.status === 'expired' ? 'bg-red-100 text-red-800' :
                      job.status === 'cancelled' ? 'bg-gray-200 text-gray-700' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">
                      {rateLabel}
                    </div>
                    <div className="text-sm font-bold text-blue-700 whitespace-nowrap">
                      {rateDisplay}
                    </div>
                  </td>
                  <td className="p-4 text-right flex justify-end gap-2">
                    <Link href={`/jobs/${job.id}`} className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition" title="View">
                      <Eye className="w-4 h-4" />
                    </Link>
                    <Link href={`/dashboard/client/edit-job/${job.id}`} className="p-2 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition" title="Edit">
                      <Edit className="w-4 h-4" />
                    </Link>
                    <button onClick={() => handleToggle(job.id, job.status, job.title)} disabled={pending}
                      className={`p-2 rounded-lg transition ${job.status === 'open' ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}
                      title={job.status === 'open' ? 'Deactivate' : 'Reactivate'}>
                      <Power className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(job.id, job.title)} disabled={pending}
                      className="p-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              )
            })}
            {filteredJobs.length === 0 && (
              <tr><td colSpan={4} className="p-8 text-center text-gray-500 font-medium">No jobs found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}