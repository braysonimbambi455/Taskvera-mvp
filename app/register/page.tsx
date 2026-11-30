'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import PasswordInput from '@/components/PasswordInput'
import SkillsSelector from '@/components/profile/SkillsSelector'

export default function Register() {
  const router = useRouter()
  const supabase = createClient()
  
  const [role, setRole] = useState<'freelancer' | 'client'>('freelancer')
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    password: '',
    university: '',
    company_name: '',
    portfolio_url: '',
    phone: '',
  })
  const [skills, setSkills] = useState<string[]>([])
  const [agreed, setAgreed] = useState(false) // NEW: Terms Agreement State
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()

    if (!agreed) {
      setError('⚠️ You must agree to the Terms of Service and Privacy Policy to create an account.')
      return
    }

    if (role === 'freelancer' && skills.length === 0) {
      setError('⚠️ Please select at least one skill from the list.')
      return
    }

    setLoading(true)
    setError('')

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          full_name: form.full_name,
          role,
          university: role === 'freelancer' ? form.university : null,
          company_name: role === 'client' ? form.company_name : null,
        },
      },
    })

    if (authError) {
      setLoading(false)
      let msg = authError.message
      const lower = authError.message.toLowerCase()

      if (lower.includes('already registered') || lower.includes('already exists')) {
        msg = '⚠️ This email is already registered. Try logging in instead.'
      } else if (lower.includes('password')) {
        msg = '🔒 Password must be at least 6 characters.'
      } else if (lower.includes('valid email')) {
        msg = '📧 Please enter a valid email address.'
      } else if (lower.includes('rate limit')) {
        msg = '⏳ Too many attempts. Try again in a minute.'
      }

      setError(msg)
      toast.error(msg)
      return
    }

    // Save extra freelancer details
    if (authData.user && role === 'freelancer') {
      const { error: profileError } = await supabase
        .from('profiles')
        .update({ 
          skills: skills,
          portfolio_url: form.portfolio_url || null,
          phone: form.phone || null
        })
        .eq('id', authData.user.id)

      if (profileError) {
        console.error('Failed to save profile details:', profileError)
        toast.error('Account created, but some details failed to save. Please update your profile.')
      }
    }

    setLoading(false)
    toast.success('Account created successfully!')
    // Force a hard redirect so the server catches the new session
    window.location.href = '/dashboard'
  }

  const inputClass =
    'w-full border-2 border-gray-400 rounded-lg p-3 text-black font-bold placeholder:text-gray-800 placeholder:font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500'

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-12">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-extrabold text-center mb-2 text-black">
          Join TaskVera
        </h1>
        <p className="text-center text-gray-900 font-bold mb-6">
          Create your free account
        </p>

        {/* Role toggle */}
        <div className="grid grid-cols-2 gap-2 bg-gray-200 p-1 rounded-lg mb-6">
          {(['freelancer', 'client'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`py-2 rounded-md font-bold transition ${
                role === r
                  ? 'bg-white shadow text-emerald-700'
                  : 'text-gray-800 hover:text-black'
              }`}
            >
              {r === 'freelancer' ? 'Freelancer' : 'Company'}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="space-y-4">
          <input
            required
            placeholder="Full name"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            className={inputClass}
          />
          <input
            required
            type="email"
            autoComplete="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass}
          />

          <PasswordInput
            value={form.password}
            onChange={(v) => setForm({ ...form, password: v })}
            placeholder="Password (min 6 chars)"
            minLength={6}
            autoComplete="new-password"
            name="new-password"
          />

          {role === 'client' ? (
            <input
              required
              placeholder="Company name"
              value={form.company_name}
              onChange={(e) => setForm({ ...form, company_name: e.target.value })}
              className={inputClass}
            />
          ) : (
            <div className="space-y-4 border-t-2 border-gray-100 pt-4 mt-4">
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  Phone Number (M-Pesa) <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  type="tel"
                  placeholder="e.g. 0712345678"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={inputClass}
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  Select Your Skills (Required)
                </label>
                <SkillsSelector selectedSkills={skills} onChange={setSkills} />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  Portfolio Link (Optional)
                </label>
                <input
                  type="url"
                  placeholder="https://yourportfolio.com"
                  value={form.portfolio_url}
                  onChange={(e) => setForm({ ...form, portfolio_url: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border-2 border-red-400 text-red-800 font-bold text-sm rounded-lg p-3">
              {error}
            </div>
          )}

          {/* NEW: Terms and Privacy Checkbox */}
          <div className="flex items-start gap-2 pt-2">
            <input 
              type="checkbox" 
              required 
              id="terms" 
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 cursor-pointer" 
            />
            <label htmlFor="terms" className="text-sm font-medium text-gray-600 cursor-pointer">
              I agree to the <Link href="/terms" target="_blank" className="text-emerald-600 font-bold hover:underline">Terms of Service</Link> and <Link href="/privacy" target="_blank" className="text-emerald-600 font-bold hover:underline">Privacy Policy</Link>.
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 disabled:opacity-50 transition-colors shadow-md mt-2"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-gray-900 text-sm mt-6 font-bold">
          Already have an account?{' '}
          <Link
            href="/login"
            className="text-emerald-700 font-extrabold hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  )
}