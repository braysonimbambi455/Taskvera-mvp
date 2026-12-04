'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { submitReview } from '@/app/contracts/review-actions'
import { Star } from 'lucide-react'

export default function ReviewForm({ 
  contractId, 
  revieweeId, 
  revieweeName 
}: { 
  contractId: string
  revieweeId: string
  revieweeName: string 
}) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (rating === 0) return toast.error('Please select a star rating')

    startTransition(async () => {
      const res = await submitReview(contractId, revieweeId, rating, comment)
      if (res.error) {
        toast.error(res.error)
      } else {
        toast.success('Review submitted successfully!')
        setSubmitted(true)
        router.refresh()
      }
    })
  }

  if (submitted) {
    return (
      <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-6 mt-6">
        <h3 className="font-extrabold text-emerald-900 text-lg">Thank you for your review!</h3>
        <p className="text-sm text-emerald-800 font-bold">Your feedback helps keep TaskVera safe and reliable.</p>
      </div>
    )
  }

  return (
    <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 mt-6 shadow-sm">
      <h3 className="font-extrabold text-black text-lg mb-1">Leave a Review</h3>
      <p className="text-sm text-gray-600 font-bold mb-4">How was your experience working with {revieweeName}?</p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Star Rating */}
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className="p-1 hover:scale-110 transition-transform"
            >
              <Star className={`w-8 h-8 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
            </button>
          ))}
        </div>

        <textarea
          required
          rows={3}
          placeholder="Write a brief comment about their work..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border-2 border-gray-300 rounded-lg p-3 text-black font-medium focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <button
          type="submit"
          disabled={pending}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-md disabled:opacity-50"
        >
          {pending ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </div>
  )
}