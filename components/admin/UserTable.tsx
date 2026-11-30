'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { toggleUserStatus, deleteUser } from '@/app/admin/user-actions'
import { Trash2, ShieldAlert, ShieldCheck } from 'lucide-react'

export default function UserTable({ users, currentAdminId }: { users: any[], currentAdminId: string }) {
  const router = useRouter()
  const [filter, setFilter] = useState<'all' | 'client' | 'freelancer'>('all')
  const [pending, startTransition] = useTransition()

  const filteredUsers = users.filter(u => {
    if (filter === 'all') return true
    return u.role === filter
  })

  function handleToggle(userId: string, currentStatus: boolean, name: string) {
    const action = currentStatus ? 'Deactivate' : 'Activate'
    if (!confirm(`Are you sure you want to ${action} ${name}?`)) return

    startTransition(async () => {
      const res = await toggleUserStatus(userId, currentStatus)
      if (res.error) toast.error(res.error)
      else {
        toast.success(`User ${action.toLowerCase()}d`)
        router.refresh()
      }
    })
  }

  function handleDelete(userId: string, name: string) {
    if (!confirm(`⚠️ PERMANENTLY DELETE ${name}? This cannot be undone.`)) return

    startTransition(async () => {
      const res = await deleteUser(userId)
      if (res.error) toast.error(res.error)
      else {
        toast.success('User deleted')
        router.refresh()
      }
    })
  }

  return (
    <div className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden mb-10 shadow-sm">
      <div className="p-4 border-b border-gray-200 flex gap-2 bg-gray-50">
        {(['all', 'client', 'freelancer'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg font-bold text-sm capitalize transition ${
              filter === f ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
            }`}>
            {f === 'all' ? 'All Users' : f === 'client' ? 'Companies' : 'Freelancers'}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-800 font-bold text-sm">
              <th className="p-4 border-b">Name</th>
              <th className="p-4 border-b">Role</th>
              <th className="p-4 border-b">Email</th>
              <th className="p-4 border-b">Status</th>
              <th className="p-4 border-b text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredUsers.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50 transition">
                <td className="p-4 font-bold text-black">
                  {u.full_name}
                  {u.company_name && <div className="text-xs text-gray-500 font-medium">{u.company_name}</div>}
                </td>
                <td className="p-4">
                  <span className={`text-xs px-2 py-1 rounded-md font-bold uppercase ${
                    u.role === 'admin' ? 'bg-purple-100 text-purple-800' :
                    u.role === 'client' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="p-4 text-sm text-gray-600 font-medium">{u.email}</td>
                <td className="p-4">
                  <span className={`text-sm font-bold ${u.is_active ? 'text-green-600' : 'text-red-600'}`}>
                    {u.is_active ? 'Active' : 'Deactivated'}
                  </span>
                </td>
                <td className="p-4 text-right flex gap-2 justify-end">
                  {u.id !== currentAdminId && (
                    <>
                      <button onClick={() => handleToggle(u.id, u.is_active, u.full_name)} disabled={pending}
                        className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
                          u.is_active ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' : 'bg-green-100 text-green-700 hover:bg-green-200'
                        }`}>
                        {u.is_active ? 'Deactivate' : 'Activate'}
                      </button>
                      <button onClick={() => handleDelete(u.id, u.full_name)} disabled={pending}
                        className="px-3 py-2 rounded-lg text-xs font-bold bg-red-100 text-red-700 hover:bg-red-200 transition flex items-center gap-1">
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}