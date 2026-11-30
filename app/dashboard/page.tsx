import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function DashboardRouter() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // 1. If no user is logged in, send to login
  if (!user) redirect('/login')

  // 2. Fetch the role from the database
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (!profile) redirect('/login')

  // 3. Route based on role
  if (profile.role === 'admin') {
    redirect('/admin')
  } else if (profile.role === 'client' || profile.role === 'company') {
    redirect('/dashboard/client')
  } else if (profile.role === 'freelancer') {
    redirect('/dashboard/freelancer')
  } else {
    // Fallback for unknown roles
    redirect('/')
  }
}