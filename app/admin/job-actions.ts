'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function deleteJob(jobId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { data: admin } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (admin?.role !== 'admin') return { error: 'Unauthorized' }

  const { error } = await supabase.from('jobs').delete().eq('id', jobId)
  
  if (error) return { error: error.message }

  revalidatePath('/admin')
  return { success: true }
}

export async function toggleJobStatus(jobId: string, currentStatus: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return { error: 'Not authenticated' }

  // Verify admin role for safety
  const { data: admin } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (admin?.role !== 'admin') return { error: 'Unauthorized' }

  // Toggle the status: if 'open', make it 'closed'. If 'closed', make it 'open'.
  const newStatus = currentStatus === 'open' ? 'closed' : 'open'

  const { error } = await supabase
    .from('jobs')
    .update({ status: newStatus })
    .eq('id', jobId)

  if (error) return { error: error.message }

  // Refresh the admin page and the public jobs page to reflect the change
  revalidatePath('/admin')
  revalidatePath('/jobs')
  
  return { success: true }
}