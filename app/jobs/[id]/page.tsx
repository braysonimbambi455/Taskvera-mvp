import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { formatKES, formatJobRate } from '@/lib/utils'
import ProposalForm from '@/components/ProposalForm'
import ShareJobButton from '@/components/ShareJobButton'
import JobTypeBadge from '@/components/jobs/JobTypeBadge'

export const dynamic = 'force-dynamic'

export default async function JobDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: job } = await supabase
    .from('jobs')
    .select('*, profiles(full_name, company_name, avatar_url, rating)')
    .eq('id', id)
    .single()

  if (!job) notFound()

  const { data: { user } } = await supabase.auth.getUser()
  const { count } = await supabase.from('proposals')
    .select('*', { count: 'exact', head: true }).eq('job_id', id)

  const isLongTerm = job.job_type === 'long_term'
  const hasBudget = job.budget_min != null && job.budget_max != null

  const rateLabel = isLongTerm
    ? job.rate_type === 'hourly'
      ? 'Hourly Rate'
      : 'Monthly Retainer'
    : 'Budget'

  const rateDisplay = hasBudget
    ? formatJobRate({
        rate_type: job.rate_type,
        budget_min: Number(job.budget_min),
        budget_max: Number(job.budget_max),
      })
    : 'Budget Negotiable'

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link href="/jobs" className="text-blue-600 font-bold text-sm hover:underline">← Back to jobs</Link>
      <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 mt-4 shadow-sm">

        {/* Category + Job Type badges */}
        <div className="flex justify-between items-start flex-wrap gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs bg-blue-100 text-blue-800 font-bold px-3 py-1 rounded-full">
              {job.category}
            </span>
            <JobTypeBadge type={job.job_type} />
          </div>
          <span className="text-xs text-gray-500 font-bold">
            Posted on {new Date(job.created_at).toLocaleDateString('en-KE', { 
              day: 'numeric', month: 'short', year: 'numeric' 
            })}
          </span>
        </div>

        <h1 className="text-3xl font-extrabold text-black mt-4">{job.title}</h1>

        {/* Info grid: Rate / (Deadline or Duration) / Location */}
        <div className="grid md:grid-cols-3 gap-4 my-6">
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="text-xs text-gray-500 font-bold uppercase">{rateLabel}</div>
            <div className="font-extrabold text-blue-700 mt-1">
              {rateDisplay}
            </div>
          </div>

          {isLongTerm ? (
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="text-xs text-gray-500 font-bold uppercase">Duration</div>
              <div className="font-bold text-black mt-1">
                {job.duration_months
                  ? `${job.duration_months} month${job.duration_months === 1 ? '' : 's'}`
                  : 'Ongoing'}
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="text-xs text-gray-500 font-bold uppercase">Deadline</div>
              <div className="font-bold text-black mt-1">
                {job.deadline 
                  ? new Date(job.deadline).toLocaleDateString('en-KE', { 
                      day: 'numeric', month: 'short', year: 'numeric' 
                    }) 
                  : 'Flexible'}
              </div>
            </div>
          )}

          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="text-xs text-gray-500 font-bold uppercase">Location</div>
            <div className="font-bold text-black mt-1">{job.location}</div>
          </div>
        </div>

        <h2 className="font-extrabold text-lg text-black mt-6 mb-2">Description</h2>
        <p className="text-gray-800 font-medium whitespace-pre-line leading-relaxed">{job.description}</p>

        <div className="border-t-2 border-gray-100 mt-8 pt-6 flex justify-between items-center flex-wrap gap-4">
          <div>
            <div className="text-xs text-gray-500 font-bold uppercase">Posted by</div>
            <div className="font-extrabold text-black text-lg">
              {job.profiles?.company_name ?? job.profiles?.full_name}
            </div>
          </div>
          <div className="flex gap-3 items-center flex-wrap">
            <ShareJobButton jobId={job.id} jobTitle={job.title} />
            
            <span className="text-sm text-gray-600 font-bold">{count ?? 0} proposals</span>
            {user ? (
              user.id === job.client_id ? (
                <span className="text-sm text-gray-600 font-bold">You posted this job</span>
              ) : (
                <ProposalForm jobId={job.id} jobTitle={job.title} />
              )
            ) : (
              <Link href="/login" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                Log in to apply
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}