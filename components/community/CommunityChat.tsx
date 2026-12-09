'use client'

import { useEffect, useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { createPost, deletePost, clearAllPosts } from '@/app/community/actions'
import { Send, ShieldCheck, Trash2, AlertTriangle, Smile } from 'lucide-react'
import { toast } from 'sonner'
import { format } from 'date-fns'
import EmojiPicker from 'emoji-picker-react'

export default function CommunityChat({ 
  initialPosts, 
  currentUser,
  userRole
}: { 
  initialPosts: any[], 
  currentUser: any,
  userRole: string
}) {
  const supabase = createClient()
  const [posts, setPosts] = useState(initialPosts)
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const emojiPickerRef = useRef<HTMLDivElement>(null)

  const isAdmin = userRole === 'admin'

  // 1. Scroll to bottom
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight
    }
  }, [posts])

  // 2. Close emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // 3. Real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel('community_chat')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'posts' },
        async (payload) => {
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

  async function handleSend(e: React.FormEvent) {
    e.preventDefault()
    if (!content.trim()) return

    const msgContent = content
    setContent('') 
    setLoading(true)

    const res = await createPost(msgContent)
    
    if (res.error) {
      toast.error(res.error)
      setContent(msgContent) 
    }
    setLoading(false)
  }

  async function handleDelete(postId: string) {
    if (!confirm('Are you sure you want to delete this message?')) return
    
    const res = await deletePost(postId)
    if (res.error) {
      toast.error(res.error)
    } else {
      setPosts((prev) => prev.filter((p) => p.id !== postId))
      toast.success('Message deleted')
    }
  }

  async function handleClearAll() {
    if (!confirm('⚠️ WARNING: Are you sure you want to delete ALL messages in the community? This cannot be undone.')) return

    setLoading(true)
    const res = await clearAllPosts()
    
    if (res.error) {
      toast.error(res.error)
    } else {
      setPosts([]) 
      toast.success('Community chat cleared successfully.')
    }
    setLoading(false)
  }

  return (
    <div className="flex flex-col h-[calc(100dvh-200px)] sm:h-[700px] bg-white border-2 border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      
      {/* Header */}
      <div className="bg-emerald-700 p-4 text-white shrink-0 flex justify-between items-center flex-wrap gap-2">
        <div>
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            TaskVera Community Chat
          </h2>
          <p className="text-emerald-100 text-sm font-medium">Chat with freelancers and admins in real-time.</p>
        </div>
        
        {isAdmin && (
          <button
            onClick={handleClearAll}
            disabled={loading || posts.length === 0}
            className="bg-red-500 hover:bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition shadow-sm disabled:opacity-50"
          >
            <AlertTriangle className="w-3 h-3" /> Clear All
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollContainerRef}
        className="flex-grow overflow-y-auto p-4 sm:p-6 space-y-4 bg-gray-50"
      >
        {posts.length === 0 && (
          <div className="text-center text-gray-500 font-bold mt-10">
            No messages yet. Be the first to say hello!
          </div>
        )}
        
        {posts.map((post) => {
          const isMe = post.author_id === currentUser.id
          const postAuthorIsAdmin = post.profiles?.role === 'admin'

          return (
            <div key={post.id} className={`flex flex-col group ${isMe ? 'items-end' : 'items-start'}`}>
              
              {!isMe && (
                <div className="flex items-center gap-1 mb-1 ml-1">
                  <span className="text-xs font-bold text-gray-600">
                    {post.profiles?.full_name || 'User'}
                  </span>
                  {postAuthorIsAdmin && (
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-1.5 py-0.5 rounded-sm flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Admin
                    </span>
                  )}
                </div>
              )}

              <div className={`flex items-center gap-2 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                <div 
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-2 ${
                    isMe 
                      ? 'bg-emerald-600 text-white rounded-br-sm' 
                      : postAuthorIsAdmin 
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

                {(isMe || isAdmin) && (
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full"
                    title="Delete message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} className="p-3 sm:p-4 bg-white border-t-2 border-gray-100 flex gap-2 shrink-0 relative">
        
        {/* Emoji Picker Popup */}
        {showEmojiPicker && (
          <div ref={emojiPickerRef} className="absolute bottom-20 left-4 z-50 shadow-2xl">
            <EmojiPicker 
              onEmojiClick={(emojiData) => {
                setContent((prev) => prev + emojiData.emoji)
              }}
              width={300}
              height={400}
            />
          </div>
        )}

        {/* Emoji Toggle Button */}
        <button
          type="button"
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          className={`p-3 rounded-lg transition shrink-0 ${showEmojiPicker ? 'bg-emerald-50 text-emerald-600' : 'text-gray-500 hover:text-emerald-600 hover:bg-emerald-50'}`}
          title="Add Emoji"
        >
          <Smile className="w-6 h-6" />
        </button>

        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Type your message..."
          className="flex-grow min-w-0 border-2 border-gray-300 rounded-lg px-4 py-3 font-medium text-black focus:outline-none focus:ring-2 focus:ring-emerald-500"
          disabled={loading}
        />
        <button 
          type="submit"
          disabled={loading}
          className="bg-emerald-600 text-white px-4 sm:px-6 py-3 rounded-lg font-bold hover:bg-emerald-700 transition shadow-md flex items-center gap-2 disabled:opacity-50 shrink-0"
        >
          <Send className="w-5 h-5 hidden sm:block" />
          <span>Send</span>
        </button>
      </form>
    </div>
  )
}