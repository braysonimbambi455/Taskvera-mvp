import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import UserTable from '@/components/admin/UserTable'
import JobTable from '@/components/admin/JobTable'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') redirect('/dashboard')

  // Fetch all users
  const { data: users } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false })

  // Fetch all jobs with client info
  const { data: jobs } = await supabase
    .from('jobs')
    .select('*, profiles!jobs_client_id_fkey(full_name, company_name)')
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-black">Admin Panel</h1>
        <p className="text-gray-800 font-bold mt-1">Manage all users and moderate jobs on the platform.</p>
      </div>

      <UserTable users={users ?? []} currentAdminId={user.id} />
      <JobTable jobs={jobs ?? []} />
    </div>
  )
}