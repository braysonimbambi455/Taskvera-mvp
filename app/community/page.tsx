import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import CommunityChat from '@/components/community/CommunityChat'

export const dynamic = 'force-dynamic'

export default async function CommunityPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  // 1. Fetch the user's profile to check if they are an admin
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  // 2. Fetch the initial chat history (ordered oldest to newest for the chat layout)
  const { data: posts } = await supabase
    .from('posts')
    .select('*, profiles(full_name, role, avatar_url)')
    .order('created_at', { ascending: true })

  return (
    // Added bg-gray-50 and min-h-screen here to fix mobile visibility
    <div className="max-w-4xl mx-auto px-6 py-12 bg-gray-50 min-h-screen">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-black mb-2">Community</h1>
        <p className="text-gray-800 font-bold">Connect, share tips, and hear from the TaskVera team.</p>
      </div>

      <CommunityChat 
        initialPosts={posts || []} 
        currentUser={user} 
        userRole={profile?.role || 'freelancer'} // 3. Pass the role to the component
      />
    </div>
  )
}