'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function deleteJob(jobId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  // Verify ownership
  const { data: job } = await supabase.from('jobs').select('client_id').eq('id', jobId).single()
  if (!job || job.client_id !== user.id) return { error: 'Unauthorized' }

  const { error } = await supabase.from('jobs').delete().eq('id', jobId)
  if (error) return { error: error.message }

  revalidatePath('/dashboard/client')
  revalidatePath('/jobs')
  return { success: true }
}

export async function toggleJobStatus(jobId: string, currentStatus: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { data: job } = await supabase.from('jobs').select('client_id').eq('id', jobId).single()
  if (!job || job.client_id !== user.id) return { error: 'Unauthorized' }

  // Toggle between 'open' and 'cancelled' (deactivated)
  const newStatus = currentStatus === 'open' ? 'cancelled' : 'open'

  const { error } = await supabase.from('jobs').update({ status: newStatus }).eq('id', jobId)
  if (error) return { error: error.message }

  revalidatePath('/dashboard/client')
  revalidatePath('/jobs')
  return { success: true, newStatus }
}