'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { createPost } from '@/app/community/actions'
import { Send } from 'lucide-react'

export default function CreatePostForm() {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!content.trim()) return

    setLoading(true)
    const res = await createPost(content)
    
    if (res.error) {
      toast.error(res.error)
    } else {
      toast.success('Posted to the community!')
      setContent('') // Clear the input
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl border-2 border-gray-200 shadow-sm mb-8">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Share an update, ask a question, or post a tip..."
        className="w-full p-3 border-2 border-gray-300 rounded-lg text-black font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 mb-3"
        rows={3}
        required
      />
      <div className="flex justify-between items-center">
        <p className="text-xs text-gray-500 font-bold">Be respectful. Admin announcements will have a badge.</p>
        <button
          type="submit"
          disabled={loading}
          className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-emerald-700 disabled:opacity-50 transition flex items-center gap-2"
        >
          <Send className="w-4 h-4" />
          {loading ? 'Posting...' : 'Post'}
        </button>
      </div>
    </form>
  )
}