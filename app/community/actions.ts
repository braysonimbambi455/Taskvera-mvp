'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createPost(content: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'You must be logged in to post.' }

  const { error } = await supabase.from('posts').insert({
    author_id: user.id,
    content: content
  })

  if (error) return { error: error.message }

  // Refresh the community page to show the new post
  revalidatePath('/community')
  return { success: true }
}