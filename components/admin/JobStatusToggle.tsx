'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { toggleJobStatus } from '@/app/admin/job-actions'
import { Power, PowerOff } from 'lucide-react'

export default function JobStatusToggle({ 
  jobId, 
  currentStatus 
}: { 
  jobId: string, 
  currentStatus: string 
}) {
  const [loading, setLoading] = useState(false)

  async function handleToggle() {
    setLoading(true)
    const result = await toggleJobStatus(jobId, currentStatus)
    
    if (result?.error) {
      toast.error(result.error)
    } else {
      toast.success(`Job ${currentStatus === 'open' ? 'deactivated' : 'activated'} successfully.`)
    }
    setLoading(false)
  }

  const isOpen = currentStatus === 'open'

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-bold transition disabled:opacity-50 ${
        isOpen 
          ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200' 
          : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
      }`}
    >
      {isOpen ? (
        <>
          <PowerOff className="w-4 h-4" /> Deactivate
        </>
      ) : (
        <>
          <Power className="w-4 h-4" /> Activate
        </>
      )}
    </button>
  )
}   