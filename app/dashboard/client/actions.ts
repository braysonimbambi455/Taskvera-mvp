'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateProposalStatus(proposalId: string, newStatus: 'accepted' | 'rejected') {
  const supabase = await createClient()

  // 1. Verify the user is logged in
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // 2. Fetch the proposal (Safely)
  const { data: proposal, error: fetchError } = await supabase
    .from('proposals')
    .select('*')
    .eq('id', proposalId)
    .single()

  if (fetchError || !proposal) throw new Error('Proposal not found')

  // 3. Update the proposal status
  const { error: updateError } = await supabase
    .from('proposals')
    .update({ status: newStatus })
    .eq('id', proposalId)

  if (updateError) throw new Error(updateError.message)

  // 4. If accepted, create the Contract AND update the Job status
  if (newStatus === 'accepted') {
    
    // 🔥 FIX: Check if a contract already exists for this specific job + freelancer
    const { data: existingContract } = await supabase
      .from('contracts')
      .select('id')
      .eq('job_id', proposal.job_id)
      .eq('freelancer_id', proposal.freelancer_id)
      .maybeSingle()

    if (!existingContract) {
      // If it doesn't exist, create it
      const { error: insertError } = await supabase
        .from('contracts')
        .insert({
          job_id: proposal.job_id,
          freelancer_id: proposal.freelancer_id,
          client_id: user.id,
          amount: proposal.bid_amount,
          status: 'active'
        })

      if (insertError) {
        console.error('Failed to create contract:', insertError.message)
        // Stop the function and return an error to the UI instead of crashing
        return { error: insertError.message }
      }
    } else {
      // Contract exists, so we skip insertion.
      console.log('Contract already exists for this job and freelancer.')
    }

    // Update the job to 'in_progress'
    await supabase
      .from('jobs')
      .update({ status: 'in_progress' })
      .eq('id', proposal.job_id)
  }

  // 5. Fetch the Job Title safely for the notification
  const { data: job } = await supabase
    .from('jobs')
    .select('title')
    .eq('id', proposal.job_id)
    .single()

  const jobTitle = job?.title || 'a job'

  // 6. Send a notification to the freelancer
  const notificationTitle = newStatus === 'accepted' ? 'Proposal Accepted! 🎉' : 'Proposal Rejected'
  const notificationMessage = newStatus === 'accepted' 
    ? `Your proposal for "${jobTitle}" was accepted. Check your dashboard for next steps!`
    : `Your proposal for "${jobTitle}" was not accepted this time. Keep applying!`

  await supabase.from('notifications').insert({
    user_id: proposal.freelancer_id,
    title: notificationTitle,
    message: notificationMessage,
    link: '/dashboard/freelancer'
  })

  // 7. Refresh both dashboards
  revalidatePath('/dashboard/client')
  revalidatePath('/dashboard/freelancer')
  
  return { success: true }
}