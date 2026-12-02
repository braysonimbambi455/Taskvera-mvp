'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { releasePayment } from '@/app/contracts/payment-actions'
import { CheckCircle, Banknote } from 'lucide-react'

export default function ClientMarkPaidButton({ 
  contractId, 
  amount 
}: { 
  contractId: string
  amount: number 
}) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  function handleMarkPaid() {
    if (!confirm(`Have you sent KES ${amount.toLocaleString()} to the freelancer via M-Pesa?\n\nClick OK to confirm you have paid.`)) return

    startTransition(async () => {
      const res = await releasePayment(contractId)
      if (res.error) {
        toast.error(res.error)
      } else {
        toast.success('Payment confirmed! The freelancer has been notified.')
        router.refresh()
      }
    })
  }

  return (
    <div className="bg-green-50 border-2 border-green-500 rounded-2xl p-6 mt-6 shadow-sm">
      <h3 className="font-extrabold text-green-900 text-lg mb-2 flex items-center gap-2">
        <CheckCircle className="w-5 h-5" /> Work Delivered
      </h3>
      <p className="text-sm text-green-800 font-bold mb-4">
        The freelancer has delivered the work. Please review it in the chat. If you are satisfied and have sent the payment directly to their M-Pesa number, confirm it below.
      </p>
      
      <button
        onClick={handleMarkPaid}
        disabled={pending}
        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition shadow-md disabled:opacity-50"
      >
        <Banknote className="w-5 h-5" />
        {pending ? 'Confirming...' : `Mark as Paid (KES ${amount.toLocaleString()})`}
      </button>
    </div>
  )
}