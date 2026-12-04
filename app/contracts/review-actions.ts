'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function submitReview(
  contractId: string,
  revieweeId: string,
  rating: number,
  comment: string
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  // 1. Insert the review
  const { error: reviewError } = await supabase
    .from('reviews')
    .insert({
      contract_id: contractId,
      reviewer_id: user.id,
      reviewee_id: revieweeId,
      rating,
      comment,
    })

  if (reviewError) return { error: reviewError.message }

  // 2. Fetch all reviews for this freelancer to calculate new average
  const { data: reviews } = await supabase
    .from('reviews')
    .select('rating')
    .eq('reviewee_id', revieweeId)

  if (reviews && reviews.length > 0) {
    const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0)
    const newAverage = totalRating / reviews.length

    // 3. Update the freelancer's profile with the new rating
    await supabase
      .from('profiles')
      .update({ rating: newAverage })
      .eq('id', revieweeId)
  }

  revalidatePath(`/contracts/${contractId}`)
  revalidatePath(`/profile/${revieweeId}`)
  revalidatePath('/freelancers')
  
  return { success: true }
}