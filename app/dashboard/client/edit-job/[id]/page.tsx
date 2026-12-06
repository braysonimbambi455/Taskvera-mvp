import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import EditJobForm from '@/components/dashboard/EditJobForm'

export const dynamic = 'force-dynamic'

export default async function EditJobPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: job } = await supabase
    .from('jobs')
    .select('*')
    .eq('id', id)
    .single()

  if (!job || job.client_id !== user.id) notFound()

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-extrabold text-black mb-8">Edit Job</h1>
      <EditJobForm job={job} />
    </div>
  )
}