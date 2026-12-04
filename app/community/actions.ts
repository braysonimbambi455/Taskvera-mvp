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

export async function deletePost(postId: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'You must be logged in.' }

  // Delete the post. 
  // The RLS policy in the database guarantees they can only delete their own post.
  const { error } = await supabase
    .from('posts')
    .delete()
    .eq('id', postId)
    .eq('author_id', user.id) // Double-check in code for safety

  if (error) return { error: error.message }

  // Revalidate the page just in case realtime misses it
  revalidatePath('/community')
  
  return { success: true }
}