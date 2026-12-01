'use client'

import { useEffect, useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { createPost } from '@/app/community/actions'
import { Send, ShieldCheck } from 'lucide-react'
import { toast } from 'sonner'
import { format } from 'date-fns'

export default function CommunityChat({ 
  initialPosts, 
  currentUser 
}: { 
  initialPosts: any[], 
  currentUser: any 
}) {
  const supabase = createClient()
  const [posts, setPosts] = useState(initialPosts)
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  // 1. Auto-scroll to the bottom on load and when new messages arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [posts])

  // 2. Subscribe to new posts in real-time
  useEffect(() => {
    const channel = supabase
      .channel('community_chat')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'posts' },
        async (payload) => {
          // Fetch the profile of the person who just posted
          const { data: profile } = await supabase
            .from('profiles')
            .select('full_name, role, avatar_url')
            .eq('id', payload.new.author_id)
            .single()

          const newPost = { ...payload.new, profiles: profile }
          setPosts((prev) => [...prev, newPost])
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase])

  // 3. Send Message
  async function handleSend(e: React.FormEvent) {
    e.preventDefault()
    if (!content.trim()) return

    const msgContent = content
    setContent('') // Clear input immediately
    setLoading(true)

    const res = await createPost(msgContent)
    
    if (res.error) {
      toast.error(res.error)
      setContent(msgContent) // Put text back if it failed
    }
    setLoading(false)
  }

  return (
    <div className="flex flex-col h-[700px] bg-white border-2 border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      
      {/* Header */}
      <div className="bg-emerald-700 p-4 text-white">
        <h2 className="text-xl font-extrabold flex items-center gap-2">
          TaskVera Community Chat
        </h2>
        <p className="text-emerald-100 text-sm font-medium">Chat with freelancers and admins in real-time.</p>
      </div>

      {/* Messages Area */}
      <div className="flex-grow overflow-y-auto p-6 space-y-4 bg-gray-50">
        {posts.length === 0 && (
          <div className="text-center text-gray-500 font-bold mt-10">
            No messages yet. Be the first to say hello!
          </div>
        )}
        
        {posts.map((post) => {
          const isMe = post.author_id === currentUser.id
          const isAdmin = post.profiles?.role === 'admin'

          return (
            <div key={post.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
              
              {/* Name & Badge */}
              {!isMe && (
                <div className="flex items-center gap-1 mb-1 ml-1">
                  <span className="text-xs font-bold text-gray-600">
                    {post.profiles?.full_name || 'User'}
                  </span>
                  {isAdmin && (
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-1.5 py-0.5 rounded-sm flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Admin
                    </span>
                  )}
                </div>
              )}

              {/* Chat Bubble */}
              <div 
                className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                  isMe 
                    ? 'bg-emerald-600 text-white rounded-br-sm' 
                    : isAdmin 
                      ? 'bg-amber-100 text-black border border-amber-300 rounded-bl-sm'
                      : 'bg-white text-black border border-gray-200 rounded-bl-sm shadow-sm'
                }`}
              >
                <div className="text-sm font-medium whitespace-pre-wrap">{post.content}</div>
                <div className={`text-[10px] mt-1 text-right ${
                  isMe ? 'text-emerald-100' : 'text-gray-400'
                }`}>
                  {format(new Date(post.created_at), 'h:mm a')}
                </div>
              </div>

            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} className="p-4 bg-white border-t-2 border-gray-100 flex gap-2">
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Type your message..."
          className="flex-grow border-2 border-gray-300 rounded-lg px-4 py-3 font-medium text-black focus:outline-none focus:ring-2 focus:ring-emerald-500"
          disabled={loading}
        />
        <button 
          type="submit"
          disabled={loading}
          className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-emerald-700 transition shadow-md flex items-center gap-2 disabled:opacity-50"
        >
          <Send className="w-5 h-5 hidden sm:block" />
          <span>Send</span>
        </button>
      </form>
    </div>
  )
}