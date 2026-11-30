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